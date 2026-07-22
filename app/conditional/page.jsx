export default async function ConditionalPage() {
  // Runtime-false condition: the import edge exists statically but never
  // executes during prerender.
  if (process.env.NEVER_SET_VAR === '1') {
    await import('../heavy-client')
  }
  return <main><h1>conditional page — import never executed</h1></main>
}
