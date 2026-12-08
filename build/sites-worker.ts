import {publicPaths} from '../content/public-routes';
import handler from "vinext/server/fetch-handler";
import { runWithConnectorBinding } from "../lib/connector-context";
import type { ConnectorBinding } from "../lib/connector-contract.mjs";

const staticPaths = new Set(publicPaths);
const securityHeaders: readonly [string, string][] = [
  ['Strict-Transport-Security', 'max-age=31536000; includeSubDomains'],
  ['X-Content-Type-Options', 'nosniff'],
  ['X-Frame-Options', 'SAMEORIGIN'],
  ['Referrer-Policy', 'strict-origin-when-cross-origin'],
  ['Permissions-Policy', 'camera=(), geolocation=(), microphone=()'],
  ['Cross-Origin-Opener-Policy', 'same-origin-allow-popups'],
  ['Cross-Origin-Resource-Policy', 'same-origin'],
  ['Content-Security-Policy', "frame-ancestors 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; upgrade-insecure-requests"],
];
function withSecurityHeaders(headers: Headers){
  for(const [name, value] of securityHeaders){
    if(!headers.has(name)) headers.set(name, value);
  }
  return headers;
}
export default {
  async fetch(request: Request, env: Cloudflare.Env, ctx: ExecutionContext<{ CONNECTORS?: ConnectorBinding }>) {
    const url = new URL(request.url);
    // Never substitute HTML for RSC, child-mode/query URLs, legacy redirects,
    // personalised client-storage pages, POSTs or unknown paths.
    if ((request.method === 'GET' || request.method === 'HEAD') && !url.search &&
        !request.headers.has('RSC') && !request.headers.has('Next-Router-State-Tree') &&
        staticPaths.has(url.pathname) && !import.meta.env.DEV) {
      const assets = (env as unknown as {ASSETS?: Fetcher}).ASSETS;
      if (assets) {
        const assetUrl = new URL('/__public-pages/' + encodeURIComponent(url.pathname).replaceAll('%','_') + '.html', url);
        const response = await assets.fetch(new Request(assetUrl, {method: request.method}));
        if (response.ok) {
          const headers = withSecurityHeaders(new Headers(response.headers));
          headers.set('Content-Type', 'text/html; charset=utf-8');
          headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
          headers.set('Vary', 'RSC, Next-Router-State-Tree');
          headers.set('X-Heart-Render', 'prerendered');
          return new Response(response.body, {status: 200, headers});
        }
      }
    }
    let binding = ctx.props?.CONNECTORS;
    // Local preview emulates the same request-scoped capability. This branch and
    // the auxiliary service binding are absent from production builds.
    if (import.meta.env.DEV && !binding && env.CONNECTORS) {
      const preview = env.CONNECTORS;
      const expiresAt = Date.now() + 60_000;
      binding = {
        async getContext() {
          if (Date.now() >= expiresAt) return { status: "request_context_expired" };
          return preview.getContext?.() ?? { status: "binding_unavailable" };
        },
        async invoke(connectorId, actionName, args) {
          if (Date.now() >= expiresAt) {
            return { status: "request_context_expired", message: "This request has expired. Please try again." };
          }
          return preview.invoke(connectorId, actionName, args);
        },
      };
    }
    const response = await runWithConnectorBinding(binding, () => handler.fetch(request, env, ctx));
    if (response.status >= 300 && response.status < 400) return response;
    const headers = withSecurityHeaders(new Headers(response.headers));
    return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
  },
};
