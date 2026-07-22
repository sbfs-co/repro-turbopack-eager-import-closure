'use client'
import { useState } from 'react'
// Unique signature string to grep for in chunks:
export function HeavyClient() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n + 1)}>HEAVY_CLIENT_SIGNATURE_XYZ123 {n}</button>
}
export default HeavyClient
