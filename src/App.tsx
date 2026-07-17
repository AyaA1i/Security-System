import { useEffect, useState } from "react"
import { Configurator } from "@/components/Configurator"
import type { SecuritySystemData } from "@/lib/types"

function App() {
  const [data, setData] = useState<SecuritySystemData | null>(null)

  useEffect(() => {
    fetch("/data/security-system.json")
      .then((res) => res.json())
      .then(setData)
  }, [])

  if (!data) return <div className="p-6 text-muted-foreground">Loading…</div>

  return (
    <main className="min-h-screen bg-background">
      <Configurator data={data} />
    </main>
  )
}

export default App