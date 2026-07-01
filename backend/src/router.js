/**
 * A minimal router so the backend doesn't need the "express" package.
 * Supports path params like /api/leads/:id and standard HTTP methods.
 */
export class Router {
  constructor() {
    this.routes = []; // { method, segments, handler }
  }

  _add(method, pattern, handler) {
    const segments = pattern.split('/').filter(Boolean);
    this.routes.push({ method, segments, handler });
  }

  get(pattern, handler) { this._add('GET', pattern, handler); }
  post(pattern, handler) { this._add('POST', pattern, handler); }
  put(pattern, handler) { this._add('PUT', pattern, handler); }
  patch(pattern, handler) { this._add('PATCH', pattern, handler); }
  delete(pattern, handler) { this._add('DELETE', pattern, handler); }

  /** Returns { handler, params } for the first matching route, or null. */
  match(method, pathname) {
    const reqSegments = pathname.split('/').filter(Boolean);
    for (const route of this.routes) {
      if (route.method !== method) continue;
      if (route.segments.length !== reqSegments.length) continue;

      const params = {};
      let matched = true;
      for (let i = 0; i < route.segments.length; i++) {
        const routeSeg = route.segments[i];
        const reqSeg = reqSegments[i];
        if (routeSeg.startsWith(':')) {
          params[routeSeg.slice(1)] = decodeURIComponent(reqSeg);
        } else if (routeSeg !== reqSeg) {
          matched = false;
          break;
        }
      }
      if (matched) return { handler: route.handler, params };
    }
    return null;
  }
}
