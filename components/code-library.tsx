import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Code, Shield, Star, GitFork, MessageSquare, Calendar, ArrowRight } from "lucide-react"

const contracts = [
  {
    title: "DeFi Lending Protocol",
    description:
      "A comprehensive lending and borrowing protocol with collateral management and liquidation mechanisms.",
    author: "alex.dev",
    avatar: "/developer-avatar-1.png",
    verified: true,
    stars: 124,
    forks: 45,
    comments: 23,
    updatedAt: "2 days ago",
    tags: ["DeFi", "Lending", "Advanced"],
  },
  {
    title: "NFT Marketplace Contract",
    description: "Full-featured NFT marketplace with royalties, auctions, and batch operations support.",
    author: "sarah.blockchain",
    avatar: "/developer-avatar-2.png",
    verified: true,
    stars: 89,
    forks: 32,
    comments: 18,
    updatedAt: "1 week ago",
    tags: ["NFT", "Marketplace", "Intermediate"],
  },
  {
    title: "Token Staking System",
    description: "Flexible staking contract with multiple reward pools and time-locked staking options.",
    author: "mike.aptos",
    avatar: "/developer-avatar-3.png",
    verified: false,
    stars: 67,
    forks: 28,
    comments: 12,
    updatedAt: "3 days ago",
    tags: ["Staking", "Rewards", "Beginner"],
  },
]

export function CodeLibrary() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center justify-between mb-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">Featured Smart Contracts</h2>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Discover high-quality Move contracts verified by our expert community. Learn, contribute, and build upon
              proven implementations.
            </p>
          </div>

          <Button className="hidden md:flex">
            Browse All
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {contracts.map((contract, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-200">
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-primary" />
                    {contract.verified && <Shield className="h-4 w-4 text-accent" />}
                  </div>
                  <div className="flex gap-1">
                    {contract.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">{contract.title}</CardTitle>
                  <CardDescription className="mt-2 text-sm leading-relaxed">{contract.description}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={contract.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{contract.author[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium">{contract.author}</span>
                  {contract.verified && (
                    <Badge variant="outline" className="text-xs">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4" />
                      {contract.stars}
                    </div>
                    <div className="flex items-center gap-1">
                      <GitFork className="h-4 w-4" />
                      {contract.forks}
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-4 w-4" />
                      {contract.comments}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {contract.updatedAt}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="md:hidden bg-transparent">
            Browse All Contracts
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
