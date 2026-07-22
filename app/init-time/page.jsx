import { REGISTRY } from '../registry'
export default function InitTimePage() {
  // Registry loaded at module init (TLA); component never rendered.
  return <main><h1>init-time page — registry has {Object.keys(REGISTRY).length} entries</h1></main>
}
