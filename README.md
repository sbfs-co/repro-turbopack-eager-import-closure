# Repro: Turbopack attributes client chunks by `import()` closure, not by render

Four pages reference the same heavy client component (`app/heavy-client.jsx`) in different ways:

| page | how it references the component | renders it? |
|---|---|---|
| `/lazy` | `await import()` + renders it | yes (control) |
| `/no-render` | `await import()` executed, never rendered | no |
| `/init-time` | module-scope registry holds the reference | no |
| `/conditional` | `import()` behind a runtime-false branch, never executed | no |
| `/other` | no reference at all | no |

## Run

```bash
npm install   # or bun install

# Turbopack production build
npx next build
# → inspect .next: the heavy-client chunk is referenced in the eager
#   script set of ALL four referencing pages (only /other is clean)

# Webpack build for comparison
npx next build --webpack
# → only /lazy ships the chunk
```

To inspect, grep the build manifests / rendered HTML for the chunk containing
the `HEAVY_CLIENT_SIGNATURE_XYZ123` string from `heavy-client.jsx`.

## Expected

Chunk attribution based on what a page can actually render (Webpack behavior):
`import()` edges that are never executed/rendered should at most produce async
chunks, not entries in the page's eager script set.

## Observed

Under Turbopack all `import()` edges in the route segment's server-graph
closure are emitted eagerly, executed or not. Same result with
`cacheComponents` on/off.
