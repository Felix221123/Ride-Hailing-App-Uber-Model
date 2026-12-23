// Minimal types for the Cloudflare runtime modules used by src/worker.ts.
// Wrangler provides the real modules when it bundles the Worker.
declare module "cloudflare:workers" {
    export const env: Record<string, unknown>
}

declare module "cloudflare:node" {
    export function httpServerHandler(options: { port: number }): unknown
}
