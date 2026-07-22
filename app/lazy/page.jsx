export default async function LazyPage() {
  const { HeavyClient } = await import('../heavy-client')
  return <main><h1>lazy page</h1><HeavyClient /></main>
}
