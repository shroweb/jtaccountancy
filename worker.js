export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Redirect www to non-www
    if (url.hostname === 'www.jtaccountancy.co.uk') {
      url.hostname = 'jtaccountancy.co.uk';
      return Response.redirect(url.toString(), 301);
    }
    
    // Redirect index.html to clean URL (prevents duplicate crawling)
    if (url.pathname.endsWith('/index.html')) {
      url.pathname = url.pathname.slice(0, -10); // remove 'index.html', keeping the trailing slash
      return Response.redirect(url.toString(), 301);
    }
    
    return env.ASSETS.fetch(request);
  }
};
