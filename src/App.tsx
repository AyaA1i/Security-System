import { Shield } from 'lucide-react'

import { Button } from '@/components/ui/button'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-lg rounded-lg border bg-card p-8 text-card-foreground shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <Shield className="h-6 w-6" />
          <h1 className="text-2xl font-semibold">Security System</h1>
        </div>
        <p className="mb-6 text-muted-foreground">
          React + TypeScript project initialized with shadcn/ui.
        </p>
        <Button>Get Started</Button>
      </section>
    </main>
  )
}

export default App
