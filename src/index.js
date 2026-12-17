import * as daily from './api/daily.js';
import * as endless from './api/endless.js';
import * as result from './api/result.js';
import * as vote from './api/vote.js';

const routes = { '/api/daily': daily, '/api/endless': endless, '/api/result': result, '/api/vote': vote };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const mod = routes[url.pathname];
    if (mod) {
      const fn = mod['onRequest' + request.method[0] + request.method.slice(1).toLowerCase()];
      if (!fn) return new Response('Method not allowed', { status: 405 });
      try { return await fn({ request, env }); }
      catch (e) { return new Response(JSON.stringify({ error: 'server error' }), { status: 500, headers: { 'content-type': 'application/json' } }); }
    }
    if (url.pathname.startsWith('/api/')) return new Response('Not found', { status: 404 });
    return env.ASSETS.fetch(request);
  }
};
