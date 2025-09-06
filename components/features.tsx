import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Shield, Users, Coins, GitBranch, Briefcase, Zap } from "lucide-react"

const features = [
  {
    icon: Code,
    title: "Code Library & Sharing",
    description:
      "Browse and contribute to a curated library of Move smart contracts with collaborative editing and threaded discussions.",
    badge: "Core Feature",
  },
  {
    icon: Shield,
    title: "Blockchain Verification",
    description:
      "Get your code verified by Aptos experts with on-chain verification records and transparent review processes.",
    badge: "Trust & Security",
  },
  {
    icon: Users,
    title: "NFT-Gated Access",
    description:
      "Verifiers mint NFTs to gain access and maintain their status, ensuring quality and accountability in the review process.",
    badge: "Web3 Native",
  },
  {
    icon: Coins,
    title: "Crypto Rewards & XP",
    description:
      "Earn XP for contributions and receive crypto airdrops based on your platform activity and verified contributions.",
    badge: "Incentivized",
  },
  {
    icon: GitBranch,
    title: "Developer Promotion",
    description:
      "Pay crypto to feature your verified contracts in the showcase section and gain visibility in the community.",
    badge: "Growth",
  },
  {
    icon: Briefcase,
    title: "Talent Marketplace",
    description: "Connect with employers looking for vetted Move developers and showcase your verified contributions.",
    badge: "Career",
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-4">
            <Zap className="h-3 w-3 mr-1" />
            Platform Features
          </Badge>

          <h2 className="text-3xl md:text-4xl font-bold text-balance">Everything You Need for Move Development</h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            From code sharing to blockchain verification, our platform provides all the tools and community support you
            need to excel in Move smart contract development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="relative group hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
