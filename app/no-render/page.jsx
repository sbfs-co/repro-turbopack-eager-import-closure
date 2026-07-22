export default async function NoRenderPage() {
  // Same dynamic import as /lazy, but the component is never rendered.
  const mod = await import('../heavy-client')
  return <main><h1>no-render page — imported ({typeof mod.HeavyClient === 'function' ? 'loaded' : 'missing'}) but not rendered</h1></main>
}
