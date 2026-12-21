const securityHeaders = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Canonicalise protocol, hostname and index paths in a single redirect.
    let shouldRedirect = false;
    if (url.protocol !== 'https:') {
      url.protocol = 'https:';
      shouldRedirect = true;
    }
    if (url.hostname === 'www.jtaccountancy.co.uk') {
      url.hostname = 'jtaccountancy.co.uk';
      shouldRedirect = true;
    }
    if (url.pathname.endsWith('/index.html')) {
      url.pathname = url.pathname.slice(0, -10);
      shouldRedirect = true;
    }
    if (shouldRedirect) {
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(securityHeaders)) headers.set(name, value);

    // File names are not hashed, so styles and scripts get a short lifetime.
    if (response.ok || response.status === 304) {
      if (/\.(woff2?|ttf)$/i.test(url.pathname)) headers.set('Cache-Control', 'public, max-age=31536000');
      else if (/\.(png|jpe?g|webp|avif|svg|gif|ico|mp4)$/i.test(url.pathname)) headers.set('Cache-Control', 'public, max-age=604800');
      else if (/\.(css|js)$/i.test(url.pathname)) headers.set('Cache-Control', 'public, max-age=3600');
    }

    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
};
