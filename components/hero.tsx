import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Code, Shield, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <Badge variant="secondary" className="mb-4">
              <Zap className="h-3 w-3 mr-1" />
              Powered by Aptos Blockchain
            </Badge>

            <h1 className="text-4xl md:text-6xl font-bold text-balance">
              The Future of <span className="text-primary">Move Smart Contract</span> Development
            </h1>

            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Join the premier platform for Move developers. Share code, get verified by experts, earn rewards, and
              connect with top blockchain talent in the Aptos ecosystem.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <Code className="h-5 w-5 mr-2" />
              Start Building
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>

            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              <Shield className="h-5 w-5 mr-2" />
              Become a Verifier
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">1,200+</div>
              <div className="text-muted-foreground">Verified Contracts</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-muted-foreground">Active Developers</div>
            </div>
            <div className="text-center space-y-2">
              <div className="text-3xl font-bold text-primary">50+</div>
              <div className="text-muted-foreground">Expert Verifiers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
