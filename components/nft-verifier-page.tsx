"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Trophy, Zap, Crown, Star, CheckCircle, Clock, Wallet, ArrowRight, AlertCircle } from "lucide-react"
import Link from "next/link"

const nftTiers = [
  {
    id: "bronze",
    name: "Bronze Verifier",
    description: "Entry-level verification access with basic privileges",
    price: "50 APT",
    color: "from-amber-600 to-amber-800",
    icon: Shield,
    benefits: [
      "Verify beginner-level contracts",
      "Access to verification queue",
      "Basic reputation tracking",
      "Community forum access",
    ],
    requirements: ["Connect Aptos wallet", "Complete verifier training", "Pass basic assessment"],
    maxReviews: 10,
    categories: ["Token", "Basic DeFi"],
  },
  {
    id: "silver",
    name: "Silver Verifier",
    description: "Intermediate verification access with enhanced privileges",
    price: "150 APT",
    color: "from-slate-400 to-slate-600",
    icon: Star,
    benefits: [
      "Verify intermediate contracts",
      "Priority queue access",
      "Advanced analytics dashboard",
      "Mentorship opportunities",
      "Higher reward multipliers",
    ],
    requirements: [
      "Hold Bronze NFT for 30 days",
      "Complete 25+ successful verifications",
      "Maintain 95%+ approval rate",
      "Pass intermediate assessment",
    ],
    maxReviews: 25,
    categories: ["DeFi", "NFT", "Gaming"],
  },
  {
    id: "gold",
    name: "Gold Verifier",
    description: "Expert-level verification with full platform privileges",
    price: "500 APT",
    color: "from-yellow-400 to-yellow-600",
    icon: Crown,
    benefits: [
      "Verify all contract types",
      "Exclusive high-value contracts",
      "Governance voting rights",
      "Revenue sharing program",
      "Platform decision influence",
      "Custom verification tools",
    ],
    requirements: [
      "Hold Silver NFT for 60 days",
      "Complete 100+ successful verifications",
      "Maintain 98%+ approval rate",
      "Expert assessment completion",
      "Community endorsement",
    ],
    maxReviews: "Unlimited",
    categories: ["All Categories", "Advanced Security", "Cross-chain"],
  },
]

const userStats = {
  currentTier: "bronze",
  verificationsCompleted: 34,
  approvalRate: 97.1,
  daysActive: 45,
  aptBalance: 234.5,
  hasWallet: true,
}

export function NFTVerifierPage() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null)
  const [mintingStatus, setMintingStatus] = useState<"idle" | "minting" | "success" | "error">("idle")
  const [activeTab, setActiveTab] = useState("mint")

  const handleMintNFT = async (tierId: string) => {
    setMintingStatus("minting")
    setSelectedTier(tierId)

    // Simulate minting process
    setTimeout(() => {
      setMintingStatus("success")
    }, 3000)
  }

  const canUpgrade = (tier: any) => {
    if (tier.id === "bronze") return true
    if (tier.id === "silver") {
      return (
        userStats.currentTier === "bronze" &&
        userStats.verificationsCompleted >= 25 &&
        userStats.approvalRate >= 95 &&
        userStats.daysActive >= 30
      )
    }
    if (tier.id === "gold") {
      return (
        userStats.currentTier === "silver" &&
        userStats.verificationsCompleted >= 100 &&
        userStats.approvalRate >= 98 &&
        userStats.daysActive >= 90
      )
    }
    return false
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold flex items-center justify-center gap-3">
            <Shield className="h-10 w-10 text-primary" />
            Verifier NFT System
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Mint NFTs to gain verifier status and unlock exclusive verification privileges on the MoveHub platform
          </p>
        </div>

        {/* Wallet Status */}
        {!userStats.hasWallet && (
          <Alert className="mb-8">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please connect your Aptos wallet to mint verifier NFTs and access verification features.
              <Button variant="link" className="ml-2 p-0 h-auto">
                Connect Wallet
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Current Status */}
        {userStats.hasWallet && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Your Verifier Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Current Tier</p>
                  <Badge variant="default" className="text-sm px-3 py-1">
                    {userStats.currentTier.charAt(0).toUpperCase() + userStats.currentTier.slice(1)} Verifier
                  </Badge>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Verifications</p>
                  <p className="text-2xl font-bold">{userStats.verificationsCompleted}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Approval Rate</p>
                  <p className="text-2xl font-bold">{userStats.approvalRate}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">APT Balance</p>
                  <p className="text-2xl font-bold">{userStats.aptBalance}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="mint">Mint NFT</TabsTrigger>
            <TabsTrigger value="collection">My Collection</TabsTrigger>
            <TabsTrigger value="benefits">Benefits & Requirements</TabsTrigger>
          </TabsList>

          <TabsContent value="mint" className="space-y-8 mt-8">
            {/* NFT Tiers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {nftTiers.map((tier) => {
                const canMint = canUpgrade(tier)
                const isCurrentTier = userStats.currentTier === tier.id

                return (
                  <Card
                    key={tier.id}
                    className={`relative overflow-hidden ${isCurrentTier ? "ring-2 ring-primary" : ""}`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-5`} />

                    <CardHeader className="text-center space-y-4">
                      <div className={`mx-auto p-4 rounded-full bg-gradient-to-br ${tier.color} text-white w-fit`}>
                        <tier.icon className="h-8 w-8" />
                      </div>

                      <div>
                        <CardTitle className="text-xl">{tier.name}</CardTitle>
                        <CardDescription className="mt-2">{tier.description}</CardDescription>
                      </div>

                      <div className="space-y-2">
                        <div className="text-3xl font-bold">{tier.price}</div>
                        <Badge variant="outline" className="text-xs">
                          Max {tier.maxReviews} reviews/month
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      <div className="space-y-3">
                        <h4 className="font-medium text-sm">Benefits:</h4>
                        <ul className="space-y-2">
                          {tier.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-medium text-sm">Categories:</h4>
                        <div className="flex flex-wrap gap-1">
                          {tier.categories.map((category) => (
                            <Badge key={category} variant="outline" className="text-xs">
                              {category}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4">
                        {isCurrentTier ? (
                          <Button disabled className="w-full">
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Current Tier
                          </Button>
                        ) : canMint ? (
                          <Button
                            className="w-full"
                            onClick={() => handleMintNFT(tier.id)}
                            disabled={mintingStatus === "minting"}
                          >
                            {mintingStatus === "minting" && selectedTier === tier.id ? (
                              <>
                                <Clock className="h-4 w-4 mr-2 animate-spin" />
                                Minting...
                              </>
                            ) : (
                              <>
                                <Zap className="h-4 w-4 mr-2" />
                                Mint NFT
                              </>
                            )}
                          </Button>
                        ) : (
                          <div className="space-y-2">
                            <Button disabled className="w-full">
                              Requirements Not Met
                            </Button>
                            <p className="text-xs text-muted-foreground text-center">
                              Check requirements tab for details
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Minting Success */}
            {mintingStatus === "success" && (
              <Alert className="border-green-200 bg-green-50 dark:bg-green-950/20">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-700 dark:text-green-300">
                  <strong>NFT Minted Successfully!</strong> Your verifier NFT has been minted and you now have access to
                  enhanced verification privileges.
                  <Link href="/nft-collection" className="ml-2">
                    <Button variant="link" className="p-0 h-auto text-green-700 dark:text-green-300">
                      View Collection <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          <TabsContent value="collection" className="space-y-6 mt-8">
            <div className="text-center py-12">
              <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Your NFT Collection</h3>
              <p className="text-muted-foreground mb-6">
                View and manage your verifier NFTs and their associated privileges
              </p>
              <Link href="/nft-collection">
                <Button>
                  <Trophy className="h-4 w-4 mr-2" />
                  View Full Collection
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="benefits" className="space-y-6 mt-8">
            <div className="space-y-8">
              {nftTiers.map((tier) => (
                <Card key={tier.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-br ${tier.color} text-white`}>
                        <tier.icon className="h-5 w-5" />
                      </div>
                      {tier.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium mb-3">Requirements:</h4>
                        <ul className="space-y-2">
                          {tier.requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Benefits:</h4>
                        <ul className="space-y-2">
                          {tier.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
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
