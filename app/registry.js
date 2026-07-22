// Mimics forge defaults.ts: top-level await dynamic import at module init.
const [heavy] = await Promise.all([import('./heavy-client')])
export const REGISTRY = { heavy: heavy.HeavyClient }
