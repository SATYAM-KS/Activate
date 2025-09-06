"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Shield, Trophy, Crown, Star, Calendar, Zap, Award, ExternalLink, Copy, Share } from "lucide-react"
import Link from "next/link"

const ownedNFTs = [
  {
    id: "bronze-001",
    name: "Bronze Verifier #001",
    tier: "bronze",
    mintedAt: "2024-01-15",
    tokenId: "0x1234...5678",
    image: "/nft-bronze.png",
    attributes: {
      tier: "Bronze",
      mintNumber: 1,
      verificationPower: 10,
      specialAbility: "Basic Verification",
    },
    stats: {
      verificationsUsed: 34,
      maxVerifications: 50,
      daysActive: 45,
      rewardsEarned: "125.5 APT",
    },
    isActive: true,
  },
]

const nftHistory = [
  {
    id: "1",
    action: "Minted",
    nft: "Bronze Verifier #001",
    timestamp: "2024-01-15T10:30:00Z",
    txHash: "0xabcd...1234",
    cost: "50 APT",
  },
  {
    id: "2",
    action: "Verification Completed",
    nft: "Bronze Verifier #001",
    timestamp: "2024-01-16T14:20:00Z",
    txHash: "0xefgh...5678",
    reward: "2.5 APT",
  },
  {
    id: "3",
    action: "Verification Completed",
    nft: "Bronze Verifier #001",
    timestamp: "2024-01-17T09:15:00Z",
    txHash: "0xijkl...9012",
    reward: "3.0 APT",
  },
]

const achievements = [
  {
    id: "first_mint",
    title: "First Mint",
    description: "Minted your first verifier NFT",
    icon: Trophy,
    earned: true,
    rarity: "Common",
  },
  {
    id: "speed_verifier",
    title: "Speed Verifier",
    description: "Complete 10 verifications in 24 hours",
    icon: Zap,
    earned: true,
    rarity: "Rare",
  },
  {
    id: "trusted_reviewer",
    title: "Trusted Reviewer",
    description: "Maintain 95%+ approval rate for 30 days",
    icon: Shield,
    earned: false,
    progress: 85,
    rarity: "Epic",
  },
]

export function NFTCollectionPage() {
  const [activeTab, setActiveTab] = useState("collection")
  const [selectedNFT, setSelectedNFT] = useState(ownedNFTs[0])

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "bronze":
        return "from-amber-600 to-amber-800"
      case "silver":
        return "from-slate-400 to-slate-600"
      case "gold":
        return "from-yellow-400 to-yellow-600"
      default:
        return "from-gray-400 to-gray-600"
    }
  }

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case "bronze":
        return Shield
      case "silver":
        return Star
      case "gold":
        return Crown
      default:
        return Shield
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Trophy className="h-8 w-8 text-primary" />
              My NFT Collection
            </h1>
            <p className="text-muted-foreground">Manage your verifier NFTs and track your verification achievements</p>
          </div>

          <Link href="/nft-verifier">
            <Button size="lg">
              <Zap className="h-4 w-4 mr-2" />
              Mint New NFT
            </Button>
          </Link>
        </div>

        {/* Collection Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total NFTs</p>
                  <p className="text-2xl font-bold">{ownedNFTs.length}</p>
                </div>
                <Trophy className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active NFTs</p>
                  <p className="text-2xl font-bold">{ownedNFTs.filter((nft) => nft.isActive).length}</p>
                </div>
                <Shield className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Rewards</p>
                  <p className="text-2xl font-bold">125.5 APT</p>
                </div>
                <Award className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Achievements</p>
                  <p className="text-2xl font-bold">{achievements.filter((a) => a.earned).length}</p>
                </div>
                <Star className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="collection">Collection</TabsTrigger>
            <TabsTrigger value="details">NFT Details</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="collection" className="space-y-6 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ownedNFTs.map((nft) => {
                const TierIcon = getTierIcon(nft.tier)
                const usagePercentage = (nft.stats.verificationsUsed / nft.stats.maxVerifications) * 100

                return (
                  <Card key={nft.id} className="group hover:shadow-lg transition-all duration-200">
                    <div className="relative">
                      <div
                        className={`aspect-square bg-gradient-to-br ${getTierColor(nft.tier)} rounded-t-lg flex items-center justify-center`}
                      >
                        <TierIcon className="h-24 w-24 text-white" />
                      </div>

                      {nft.isActive && <Badge className="absolute top-2 right-2 bg-green-500">Active</Badge>}
                    </div>

                    <CardHeader>
                      <CardTitle className="text-lg">{nft.name}</CardTitle>
                      <CardDescription>Minted on {new Date(nft.mintedAt).toLocaleDateString()}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Tier</p>
                          <p className="font-medium capitalize">{nft.tier}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Token ID</p>
                          <p className="font-mono text-xs">{nft.tokenId}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Verifications Used</span>
                          <span>
                            {nft.stats.verificationsUsed}/{nft.stats.maxVerifications}
                          </span>
                        </div>
                        <Progress value={usagePercentage} className="h-2" />
                      </div>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 bg-transparent"
                          onClick={() => setSelectedNFT(nft)}
                        >
                          View Details
                        </Button>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {ownedNFTs.length === 0 && (
              <div className="text-center py-12">
                <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No NFTs Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Mint your first verifier NFT to start earning verification privileges
                </p>
                <Link href="/nft-verifier">
                  <Button>
                    <Zap className="h-4 w-4 mr-2" />
                    Mint Your First NFT
                  </Button>
                </Link>
              </div>
            )}
          </TabsContent>

          <TabsContent value="details" className="space-y-6 mt-8">
            {selectedNFT && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* NFT Display */}
                <Card>
                  <CardContent className="pt-6">
                    <div
                      className={`aspect-square bg-gradient-to-br ${getTierColor(selectedNFT.tier)} rounded-lg flex items-center justify-center mb-6`}
                    >
                      {(() => {
                        const TierIcon = getTierIcon(selectedNFT.tier)
                        return <TierIcon className="h-32 w-32 text-white" />
                      })()}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-bold">{selectedNFT.name}</h3>
                        <p className="text-muted-foreground">#{selectedNFT.attributes.mintNumber}</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Token ID:</span>
                        <code className="text-sm bg-muted px-2 py-1 rounded">{selectedNFT.tokenId}</code>
                        <Button variant="ghost" size="sm" onClick={() => copyToClipboard(selectedNFT.tokenId)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1 bg-transparent">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          View on Explorer
                        </Button>
                        <Button variant="outline">
                          <Share className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* NFT Stats & Attributes */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Attributes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(selectedNFT.attributes).map(([key, value]) => (
                          <div key={key} className="space-y-1">
                            <p className="text-sm text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </p>
                            <p className="font-medium">{value}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Usage Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Verifications</p>
                            <p className="text-2xl font-bold">{selectedNFT.stats.verificationsUsed}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Days Active</p>
                            <p className="text-2xl font-bold">{selectedNFT.stats.daysActive}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground mb-2">Monthly Usage</p>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Used</span>
                            <span>
                              {selectedNFT.stats.verificationsUsed}/{selectedNFT.stats.maxVerifications}
                            </span>
                          </div>
                          <Progress
                            value={(selectedNFT.stats.verificationsUsed / selectedNFT.stats.maxVerifications) * 100}
                          />
                        </div>

                        <div>
                          <p className="text-sm text-muted-foreground">Total Rewards Earned</p>
                          <p className="text-xl font-bold text-green-600">{selectedNFT.stats.rewardsEarned}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-4 mt-8">
            <div className="space-y-4">
              {nftHistory.map((item) => (
                <Card key={item.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant={item.action === "Minted" ? "default" : "secondary"}>{item.action}</Badge>
                          <span className="font-medium">{item.nft}</span>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(item.timestamp).toLocaleString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <code className="text-xs bg-muted px-1 rounded">{item.txHash}</code>
                            <Button variant="ghost" size="sm" onClick={() => copyToClipboard(item.txHash)}>
                              <Copy className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        {item.cost && <p className="text-sm text-red-600">-{item.cost}</p>}
                        {item.reward && <p className="text-sm text-green-600">+{item.reward}</p>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.id} className={achievement.earned ? "border-primary/50 bg-primary/5" : ""}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-lg ${achievement.earned ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                      >
                        <achievement.icon className="h-6 w-6" />
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <Badge variant={achievement.rarity === "Epic" ? "default" : "outline"}>
                            {achievement.rarity}
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground">{achievement.description}</p>

                        {achievement.earned ? (
                          <Badge variant="default">
                            <Trophy className="h-3 w-3 mr-1" />
                            Earned
                          </Badge>
                        ) : achievement.progress !== undefined ? (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{achievement.progress}%</span>
                            </div>
                            <Progress value={achievement.progress} className="h-1" />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
