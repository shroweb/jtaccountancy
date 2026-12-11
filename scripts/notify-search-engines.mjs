#!/usr/bin/env node
/**
 * Notifies search engines whenever new or updated pages are added to sitemap.xml.
 *
 * - IndexNow (Bing, Yandex, DuckDuckGo, Naver, Seznam): instant URL submission
 * - Google Search Console Sitemaps API: resubmits sitemap.xml via OAuth 2.0 or Service Account
 * - Google Indexing API (optional, --google-indexing or GOOGLE_INDEXING_ENABLED=true)
 * - Google URL Inspection (--inspect [url]): checks current Google index status
 *
 * Usage:
 *   node scripts/notify-search-engines.mjs --auth         # one-time Google OAuth sign-in
 *   node scripts/notify-search-engines.mjs                # notify new/changed URLs
 *   node scripts/notify-search-engines.mjs --all          # notify every URL in sitemap.xml
 *   node scripts/notify-search-engines.mjs --dry-run      # preview without sending requests
 *   node scripts/notify-search-engines.mjs --inspect      # inspect homepage (or pass a URL)
 */

import crypto from "node:crypto";
import http from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SITE_HOST = "jtaccountancy.co.uk";
const SITE_ORIGIN = `https://${SITE_HOST}`;
const SITEMAP_URL = `${SITE_ORIGIN}/sitemap.xml`;
const INDEXNOW_KEY = "89ce589ce7d38f2d7000f1dbfbbbd76b";
const INDEXNOW_KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const STATE_FILE = path.join(ROOT, ".indexed-urls.json");
const ENV_FILE = path.join(ROOT, ".env");

const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const SUBMIT_ALL = args.includes("--all");
const AUTH_MODE = args.includes("--auth");
const INSPECT_INDEX = args.indexOf("--inspect");
const INSPECT_MODE = INSPECT_INDEX !== -1;
const INSPECT_URL =
  INSPECT_MODE && args[INSPECT_INDEX + 1] && !args[INSPECT_INDEX + 1].startsWith("--")
    ? args[INSPECT_INDEX + 1]
    : null;

async function loadDotEnv() {
  for (const name of [".env", ".env.local"]) {
    try {
      const content = await readFile(path.join(ROOT, name), "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eq = line.indexOf("=");
        if (eq === -1) continue;
        const key = line.slice(0, eq).trim();
        let val = line.slice(eq + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }
    } catch {
      // File does not exist; ignore
    }
  }
}

async function upsertEnvVar(key, value) {
  let content = "";
  try {
    content = await readFile(ENV_FILE, "utf8");
  } catch {
    content = "";
  }
  const line = `${key}=${value}`;
  const regex = new RegExp(`^${key}=.*$`, "m");
  if (regex.test(content)) {
    content = content.replace(regex, line);
  } else {
    content = content.length && !content.endsWith("\n") ? `${content}\n${line}\n` : `${content}${line}\n`;
  }
  await writeFile(ENV_FILE, content, "utf8");
}

async function parseSitemap() {
  const xml = await readFile(path.join(ROOT, "sitemap.xml"), "utf8");
  const entries = [];
  const urlBlocks = xml.matchAll(/<url>([\s\S]*?)<\/url>/g);
  for (const match of urlBlocks) {
    const block = match[1];
    const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1]?.trim();
    const lastmod = block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim() ?? "";
    if (loc) {
      entries.push({ loc, lastmod });
    }
  }
  return entries;
}

async function loadState() {
  try {
    const raw = await readFile(STATE_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : { urls: {} };
  } catch {
    return { urls: {} };
  }
}

async function saveState(entries) {
  const urls = {};
  for (const e of entries) {
    urls[e.loc] = e.lastmod;
  }
  await writeFile(
    STATE_FILE,
    JSON.stringify({ updatedAt: new Date().toISOString(), urls }, null, 2) + "\n",
    "utf8",
  );
}

async function loadOAuthClient() {
  if (process.env.GOOGLE_OAUTH_CLIENT_ID && process.env.GOOGLE_OAUTH_CLIENT_SECRET) {
    return {
      clientId: process.env.GOOGLE_OAUTH_CLIENT_ID,
      clientSecret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
      refreshToken: process.env.GOOGLE_OAUTH_REFRESH_TOKEN || null,
    };
  }

  const clientPath =
    process.env.GOOGLE_OAUTH_CLIENT_PATH || path.join(ROOT, "google-oauth-client.json");
  const resolved = path.isAbsolute(clientPath) ? clientPath : path.resolve(ROOT, clientPath);
  try {
    const raw = await readFile(resolved, "utf8");
    const parsed = JSON.parse(raw);
    const cfg = parsed.installed || parsed.web;
    if (cfg?.client_id && cfg?.client_secret) {
      return {
        clientId: cfg.client_id,
        clientSecret: cfg.client_secret,
        refreshToken: process.env.GOOGLE_OAUTH_REFRESH_TOKEN || null,
      };
    }
  } catch {
    // No OAuth client file found
  }
  return null;
}

async function loadServiceAccountCredentials() {
  if (process.env.GOOGLE_SERVICE_ACCOUNT_JSON) {
    const parsed = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON);
    if (parsed.client_email && parsed.private_key) {
      return { clientEmail: parsed.client_email, privateKey: parsed.private_key };
    }
  }

  if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY) {
    return {
      clientEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      privateKey: process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY.replace(/\\n/g, "\n"),
    };
  }

  const keyPath =
    process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH ||
    path.join(ROOT, "google-service-account.json");
  const resolved = path.isAbsolute(keyPath) ? keyPath : path.resolve(ROOT, keyPath);
  try {
    const raw = await readFile(resolved, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed.client_email && parsed.private_key) {
      return { clientEmail: parsed.client_email, privateKey: parsed.private_key };
    }
  } catch {
    // No key file found
  }

  return null;
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

async function getOAuthAccessToken(oauth) {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: oauth.clientId,
      client_secret: oauth.clientSecret,
      refresh_token: oauth.refreshToken,
      grant_type: "refresh_token",
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`Google OAuth refresh error (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function getServiceAccountAccessToken(credentials, scopes) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", typ: "JWT" };
  const payload = {
    iss: credentials.clientEmail,
    scope: scopes.join(" "),
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  };

  const unsigned = `${base64Url(JSON.stringify(header))}.${base64Url(JSON.stringify(payload))}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer
    .sign(credentials.privateKey)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");

  const assertion = `${unsigned}.${signature}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`Google Service Account OAuth error (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

async function getGoogleAccessToken(scopes) {
  const oauth = await loadOAuthClient();
  if (oauth?.refreshToken) {
    return {
      mode: "oauth",
      token: await getOAuthAccessToken(oauth),
    };
  }

  const sa = await loadServiceAccountCredentials();
  if (sa) {
    return {
      mode: "service-account",
      email: sa.clientEmail,
      token: await getServiceAccountAccessToken(sa, scopes),
    };
  }

  return null;
}

async function runInteractiveOAuth() {
  const oauth = await loadOAuthClient();
  if (!oauth) {
    console.error(
      "OAuth client not found. Save google-oauth-client.json in the project root or set GOOGLE_OAUTH_CLIENT_ID and GOOGLE_OAUTH_CLIENT_SECRET in .env.",
    );
    process.exit(1);
  }

  const scopes = [
    "https://www.googleapis.com/auth/webmasters",
    "https://www.googleapis.com/auth/indexing",
  ];

  const server = http.createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const redirectUri = `http://127.0.0.1:${port}/oauth2callback`;

  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authUrl.searchParams.set("client_id", oauth.clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", scopes.join(" "));
  authUrl.searchParams.set("access_type", "offline");
  authUrl.searchParams.set("prompt", "consent");

  console.log("\nOpen this URL in your browser to authorize Google Search Console:");
  console.log(authUrl.toString());
  console.log(`\nWaiting for callback on ${redirectUri} ...`);

  const code = await new Promise((resolve, reject) => {
    server.on("request", (req, res) => {
      const reqUrl = new URL(req.url, redirectUri);
      if (reqUrl.pathname !== "/oauth2callback") {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const err = reqUrl.searchParams.get("error");
      const authCode = reqUrl.searchParams.get("code");
      if (err) {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end(`<h1>Authorization failed</h1><p>${err}</p>`);
        server.close();
        reject(new Error(`OAuth error: ${err}`));
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end("<h1>Authorized!</h1><p>You can close this tab and return to your terminal.</p>");
      server.close();
      resolve(authCode);
    });
  });

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: oauth.clientId,
      client_secret: oauth.clientSecret,
      redirect_uri: redirectUri,
      grant_type: "authorization_code",
    }),
  });
  const tokenData = await tokenRes.json();
  if (!tokenRes.ok || !tokenData.refresh_token) {
    throw new Error(`Failed to exchange code for refresh token: ${JSON.stringify(tokenData)}`);
  }

  await upsertEnvVar("GOOGLE_OAUTH_REFRESH_TOKEN", tokenData.refresh_token);
  console.log("\n✓ Saved GOOGLE_OAUTH_REFRESH_TOKEN to .env");
}

async function submitIndexNow(urls) {
  if (!urls.length) return { skipped: true };
  const payload = {
    host: SITE_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urls.slice(0, 10000),
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await res.text().catch(() => "");
  return { ok: res.ok, status: res.status, count: payload.urlList.length, body };
}

async function submitGoogleSitemap(accessToken, siteUrl) {
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    siteUrl,
  )}/sitemaps/${encodeURIComponent(SITEMAP_URL)}`;

  const res = await fetch(endpoint, {
    method: "PUT",
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (res.ok) {
    return { ok: true, status: res.status };
  }
  const body = await res.text().catch(() => "");
  return { ok: false, status: res.status, body };
}

async function submitGoogleIndexingApi(accessToken, urls) {
  const results = { submitted: 0, failed: 0, errors: [] };
  for (const url of urls.slice(0, 200)) {
    const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url, type: "URL_UPDATED" }),
    });
    if (res.ok) {
      results.submitted += 1;
    } else {
      results.failed += 1;
      const body = await res.text().catch(() => "");
      results.errors.push({ url, status: res.status, body });
      if (res.status === 429 || res.status === 403) break;
    }
  }
  return results;
}

async function inspectUrl(accessToken, siteUrl, inspectionUrl) {
  const res = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ inspectionUrl, siteUrl }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`URL Inspection failed (${res.status}): ${JSON.stringify(data)}`);
  }
  return data.inspectionResult?.indexStatusResult;
}

async function main() {
  await loadDotEnv();

  if (AUTH_MODE) {
    await runInteractiveOAuth();
    return;
  }

  const googleSiteUrl = process.env.GSC_SITE_URL || `${SITE_ORIGIN}/`;
  const googleIndexingEnabled =
    args.includes("--google-indexing") || process.env.GOOGLE_INDEXING_ENABLED === "true";

  if (INSPECT_MODE) {
    const auth = await getGoogleAccessToken([
      "https://www.googleapis.com/auth/webmasters.readonly",
    ]);
    if (!auth) {
      console.error(
        "Google credentials not found. Run `npm run index:auth` after adding google-oauth-client.json.",
      );
      process.exit(1);
    }
    const targetUrl = INSPECT_URL || `${SITE_ORIGIN}/`;
    const status = await inspectUrl(auth.token, googleSiteUrl, targetUrl);
    console.log(`URL Inspection for ${targetUrl}:`);
    console.log(JSON.stringify(status, null, 2));
    return;
  }

  const entries = await parseSitemap();
  const state = await loadState();
  const prevUrls = state.urls || {};

  const changedEntries = SUBMIT_ALL
    ? entries
    : entries.filter((e) => !(e.loc in prevUrls) || prevUrls[e.loc] !== e.lastmod);

  const urlsToNotify = changedEntries.map((e) => e.loc);

  console.log(`Sitemap total URLs: ${entries.length}`);
  console.log(
    SUBMIT_ALL
      ? `Mode: --all (${urlsToNotify.length} URLs)`
      : `New or updated URLs since last run: ${urlsToNotify.length}`,
  );

  if (!urlsToNotify.length) {
    console.log("Nothing new to submit. Use --all to force resubmitting all URLs.");
    return;
  }

  if (DRY_RUN) {
    console.log("\n[DRY RUN] Would submit to IndexNow:", INDEXNOW_KEY_LOCATION);
    console.log("[DRY RUN] Would resubmit sitemap to Google Search Console:", googleSiteUrl);
    if (googleIndexingEnabled) {
      console.log("[DRY RUN] Would also ping Google Indexing API for each URL.");
    }
    console.log("\nURLs (showing up to 15):");
    for (const u of urlsToNotify.slice(0, 15)) {
      console.log(`  - ${u}`);
    }
    if (urlsToNotify.length > 15) {
      console.log(`  ... and ${urlsToNotify.length - 15} more`);
    }
    return;
  }

  // 1. IndexNow (Bing, Yandex, DuckDuckGo, Naver, Seznam)
  let indexNowOk = false;
  try {
    const res = await submitIndexNow(urlsToNotify);
    indexNowOk = res.ok;
    if (res.ok) {
      console.log(`✓ IndexNow accepted ${res.count} URL(s) (HTTP ${res.status})`);
    } else {
      console.error(`✗ IndexNow failed (HTTP ${res.status}): ${res.body}`);
    }
  } catch (err) {
    console.error(`✗ IndexNow error: ${err.message}`);
  }

  // 2. Google Search Console Sitemaps API (+ optional Indexing API)
  let googleOk = false;
  try {
    const scopes = ["https://www.googleapis.com/auth/webmasters"];
    if (googleIndexingEnabled) {
      scopes.push("https://www.googleapis.com/auth/indexing");
    }
    const auth = await getGoogleAccessToken(scopes);

    if (!auth) {
      console.log(
        "ℹ Google Search Console skipped (not authorized yet). Run `npm run index:auth` to connect.",
      );
    } else {
      const gscRes = await submitGoogleSitemap(auth.token, googleSiteUrl);
      if (gscRes.ok) {
        googleOk = true;
        console.log(
          `✓ Google Search Console sitemap resubmitted via ${auth.mode} (${SITEMAP_URL})`,
        );
      } else {
        console.error(
          `✗ Google Search Console sitemap submit failed (HTTP ${gscRes.status}): ${gscRes.body}`,
        );
        console.error(`  Check GSC_SITE_URL (${googleSiteUrl}) and Search Console permissions.`);
      }

      if (googleIndexingEnabled) {
        const idxRes = await submitGoogleIndexingApi(auth.token, urlsToNotify);
        console.log(
          `✓ Google Indexing API: ${idxRes.submitted} submitted, ${idxRes.failed} failed`,
        );
        if (idxRes.errors.length) {
          console.error("  First error:", idxRes.errors[0]);
        }
      }
    }
  } catch (err) {
    console.error(`✗ Google API error: ${err.message}`);
  }

  if (indexNowOk || googleOk) {
    await saveState(entries);
    console.log(`Saved ${entries.length} URLs to ${path.basename(STATE_FILE)}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
