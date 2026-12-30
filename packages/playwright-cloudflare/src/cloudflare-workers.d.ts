// Workers bindings used by this package. The generated worker-configuration.d.ts
// files stay with the test and example projects so their DOM redeclares do not
// enter the root TypeScript program.
interface CloudflareWorkerWebSocket extends WebSocket {
  accept(): void;
}

interface Response {
  readonly webSocket?: CloudflareWorkerWebSocket | null;
}

declare module 'cloudflare:workers' {
  export const env: Record<string, any>;
}
