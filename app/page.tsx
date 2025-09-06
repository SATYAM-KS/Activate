import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { CodeLibrary } from "@/components/code-library"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <Features />
        <CodeLibrary />
      </main>
    </div>
  )
}
