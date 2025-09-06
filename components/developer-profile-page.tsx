"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, MapPin, Calendar, ExternalLink, Github, Twitter, Globe } from "lucide-react"

interface DeveloperProfilePageProps {
  address: string
}

export function DeveloperProfilePage({ address }: DeveloperProfilePageProps) {
  // Mock data - in real app, fetch based on address
  const developer = {
    address: "0x1234...5678",
    name: "Alex Chen",
    title: "Senior Move Developer & Security Researcher",
    bio: "Passionate blockchain developer with 5+ years of experience building secure smart contracts. Specialized in Move language and DeFi protocols. Active contributor to the Aptos ecosystem.",
    location: "San Francisco, CA",
    joinDate: "January 2024",
    avatar: "/developer-avatar.png",
    xp: 15420,
    level: 25,
    rating: 4.9,
    reviews: 28,
    hourlyRate: "$85/hour",
    availability: "Available",
    nftTier: "Gold",
    skills: [
      { name: "Move", level: 95 },
      { name: "Rust", level: 88 },
      { name: "Smart Contracts", level: 92 },
      { name: "DeFi", level: 85 },
      { name: "Security Auditing", level: 78 },
      { name: "React", level: 82 },
    ],
    socialLinks: {
      github: "https://github.com/alexchen",
      twitter: "https://twitter.com/alexchen_dev",
      website: "https://alexchen.dev",
    },
  }

  const contracts = [
    {
      id: 1,
      name: "DeFi Lending Protocol",
      description: "Secure lending and borrowing protocol with dynamic interest rates",
      status: "Verified",
      xpEarned: 500,
      date: "2024-02-15",
      category: "DeFi",
    },
    {
      id: 2,
      name: "NFT Marketplace",
      description: "Decentralized marketplace for trading NFTs with royalty support",
      status: "Verified",
      xpEarned: 350,
      date: "2024-02-10",
      category: "NFT",
    },
    {
      id: 3,
      name: "Token Swap AMM",
      description: "Automated market maker for token swaps with liquidity pools",
      status: "Pending",
      xpEarned: 0,
      date: "2024-02-20",
      category: "DeFi",
    },
  ]

  const verifications = [
    {
      id: 1,
      contractName: "Multi-sig Wallet",
      developer: "Sarah Kim",
      findings: 2,
      severity: "Medium",
      xpEarned: 200,
      date: "2024-02-18",
    },
    {
      id: 2,
      contractName: "Staking Protocol",
      developer: "Mike Johnson",
      findings: 0,
      severity: "None",
      xpEarned: 150,
      date: "2024-02-16",
    },
  ]

  const achievements = [
    { name: "Security Expert", icon: "🛡️", rarity: "rare" },
    { name: "Code Warrior", icon: "⚔️", rarity: "uncommon" },
    { name: "Community Helper", icon: "🤝", rarity: "uncommon" },
    { name: "Blockchain Pioneer", icon: "🚀", rarity: "legendary" },
  ]

  const reviews = [
    {
      id: 1,
      reviewer: "TechCorp Inc.",
      rating: 5,
      comment:
        "Excellent work on our DeFi protocol. Alex delivered high-quality code on time and provided valuable security insights.",
      date: "2024-02-10",
      project: "Lending Protocol Development",
    },
    {
      id: 2,
      reviewer: "Blockchain Startup",
      rating: 5,
      comment:
        "Outstanding developer! Great communication and deep understanding of Move language. Highly recommended.",
      date: "2024-01-28",
      project: "Smart Contract Audit",
    },
  ]

  const getNFTBadgeColor = (tier: string) => {
    switch (tier) {
      case "Gold":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "Silver":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "Bronze":
        return "bg-amber-100 text-amber-800 border-amber-300"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Profile Header */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="h-24 w-24 mx-auto md:mx-0">
              <AvatarImage src={developer.avatar || "/placeholder.svg"} />
              <AvatarFallback className="text-2xl">
                {developer.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold">{developer.name}</h1>
                <Badge className={getNFTBadgeColor(developer.nftTier)}>{developer.nftTier} Verifier</Badge>
                <Badge
                  variant={developer.availability === "Available" ? "default" : "secondary"}
                  className={
                    developer.availability === "Available" ? "bg-green-100 text-green-800 border-green-300" : ""
                  }
                >
                  {developer.availability}
                </Badge>
              </div>

              <p className="text-lg text-muted-foreground mb-3">{developer.title}</p>
              <p className="text-muted-foreground mb-4">{developer.bio}</p>

              <div className="flex flex-col md:flex-row gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {developer.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Joined {developer.joinDate}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500" />
                  {developer.rating} ({developer.reviews} reviews)
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-2">
                <Button className="flex-1 md:flex-none">Contact Developer</Button>
                <Button variant="outline" className="flex-1 md:flex-none bg-transparent">
                  Hire for Project
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" asChild>
                    <a href={developer.socialLinks.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={developer.socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <a href={developer.socialLinks.website} target="_blank" rel="noopener noreferrer">
                      <Globe className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-2xl font-bold text-green-600 mb-1">{developer.hourlyRate}</p>
              <p className="text-sm text-muted-foreground mb-4">Hourly Rate</p>
              <div className="space-y-2">
                <div>
                  <p className="text-sm text-muted-foreground">Level</p>
                  <p className="font-bold">{developer.level}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total XP</p>
                  <p className="font-bold">{developer.xp.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="contracts">Smart Contracts</TabsTrigger>
          <TabsTrigger value="verifications">Verifications</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Skills */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Skills & Expertise</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {developer.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {achievements.map((achievement) => (
                    <div key={achievement.name} className="text-center p-3 border rounded-lg">
                      <div className="text-2xl mb-1">{achievement.icon}</div>
                      <p className="text-xs font-medium">{achievement.name}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="contracts" className="space-y-6">
          <div className="space-y-4">
            {contracts.map((contract) => (
              <Card key={contract.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{contract.name}</CardTitle>
                      <CardDescription>{contract.description}</CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={contract.status === "Verified" ? "default" : "secondary"}
                        className={contract.status === "Verified" ? "bg-green-100 text-green-800 border-green-300" : ""}
                      >
                        {contract.status}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <Badge variant="outline">{contract.category}</Badge>
                      <span>{contract.date}</span>
                      {contract.xpEarned > 0 && (
                        <span className="text-green-600 font-medium">+{contract.xpEarned} XP</span>
                      )}
                    </div>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Code
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="verifications" className="space-y-6">
          <div className="space-y-4">
            {verifications.map((verification) => (
              <Card key={verification.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{verification.contractName}</CardTitle>
                      <CardDescription>Verified for {verification.developer}</CardDescription>
                    </div>
                    <div className="text-right">
                      <Badge
                        variant={verification.severity === "None" ? "default" : "destructive"}
                        className={
                          verification.severity === "None" ? "bg-green-100 text-green-800 border-green-300" : ""
                        }
                      >
                        {verification.findings} findings
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Severity: {verification.severity}</span>
                      <span>{verification.date}</span>
                      <span className="text-green-600 font-medium">+{verification.xpEarned} XP</span>
                    </div>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Report
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <div className="space-y-4">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{review.reviewer}</CardTitle>
                      <CardDescription>{review.project}</CardDescription>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-2">{review.comment}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
