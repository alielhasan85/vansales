# ADR-002: Standalone API service (Hono on Node)
Status: Accepted

**Context:** Mobile is the main client; sync batches, SSE live map and background workers don't fit serverless functions well.

**Decision:** `apps/api` runs as its own container (Fly.io/Railway). Next.js web is just another client.

**Rejected:**
- API routes mounted inside Next.js (the first plan): long sync uploads, an SSE live map and background workers don't fit Vercel serverless functions.

**Consequences:** Two deploy targets (Vercel web, container API). Predictable latency, websockets/SSE possible, workers in same codebase.
