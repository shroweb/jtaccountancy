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

    return env.ASSETS.fetch(request);
  }
};
