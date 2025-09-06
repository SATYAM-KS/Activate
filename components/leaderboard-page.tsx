"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, TrendingUp, Users, Star } from "lucide-react"

export function LeaderboardPage() {
  const [timeframe, setTimeframe] = useState("all-time")

  const topDevelopers = [
    {
      rank: 1,
      name: "Alex Chen",
      address: "0x1234...5678",
      xp: 15420,
      contracts: 45,
      verifications: 0,
      avatar: "/developer-avatar.png",
    },
    {
      rank: 2,
      name: "Sarah Kim",
      address: "0x2345...6789",
      xp: 12890,
      contracts: 38,
      verifications: 0,
      avatar: "/developer-avatar-1.png",
    },
    {
      rank: 3,
      name: "Mike Johnson",
      address: "0x3456...7890",
      xp: 11250,
      contracts: 32,
      verifications: 0,
      avatar: "/developer-avatar.png",
    },
    {
      rank: 4,
      name: "Emma Wilson",
      address: "0x4567...8901",
      xp: 9870,
      contracts: 28,
      verifications: 0,
      avatar: "/developer-avatar-1.png",
    },
    {
      rank: 5,
      name: "David Lee",
      address: "0x5678...9012",
      xp: 8640,
      contracts: 25,
      verifications: 0,
      avatar: "/developer-avatar.png",
    },
  ]

  const topVerifiers = [
    {
      rank: 1,
      name: "Dr. Smith",
      address: "0x6789...0123",
      xp: 18750,
      contracts: 5,
      verifications: 156,
      nftTier: "Gold",
      avatar: "/developer-avatar-1.png",
    },
    {
      rank: 2,
      name: "Prof. Garcia",
      address: "0x7890...1234",
      xp: 16420,
      contracts: 8,
      verifications: 142,
      nftTier: "Gold",
      avatar: "/developer-avatar.png",
    },
    {
      rank: 3,
      name: "Lisa Wang",
      address: "0x8901...2345",
      xp: 14680,
      contracts: 12,
      verifications: 128,
      nftTier: "Silver",
      avatar: "/developer-avatar-1.png",
    },
    {
      rank: 4,
      name: "John Davis",
      address: "0x9012...3456",
      xp: 13250,
      contracts: 6,
      verifications: 115,
      nftTier: "Silver",
      avatar: "/developer-avatar.png",
    },
    {
      rank: 5,
      name: "Anna Brown",
      address: "0x0123...4567",
      xp: 11890,
      contracts: 9,
      verifications: 98,
      nftTier: "Bronze",
      avatar: "/developer-avatar-1.png",
    },
  ]

  const weeklyRisers = [
    { name: "Tom Wilson", xpGain: 1250, rank: 12, change: "+8" },
    { name: "Maria Lopez", xpGain: 980, rank: 18, change: "+12" },
    { name: "Chris Taylor", xpGain: 875, rank: 25, change: "+15" },
    { name: "Nina Patel", xpGain: 720, rank: 31, change: "+9" },
  ]

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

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
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground">See how you rank against other developers and verifiers</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Developers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">+23 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Verifiers</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">+5 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total XP Earned</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4M</div>
            <p className="text-xs text-muted-foreground">+15K this week</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="developers" className="space-y-6">
        <TabsList>
          <TabsTrigger value="developers">Top Developers</TabsTrigger>
          <TabsTrigger value="verifiers">Top Verifiers</TabsTrigger>
          <TabsTrigger value="rising">Weekly Risers</TabsTrigger>
        </TabsList>

        <TabsContent value="developers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Developers</CardTitle>
              <CardDescription>
                Ranked by total XP earned from contract submissions and community contributions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topDevelopers.map((developer) => (
                  <div
                    key={developer.rank}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8">{getRankIcon(developer.rank)}</div>
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={developer.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {developer.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{developer.name}</p>
                        <p className="text-sm text-muted-foreground">{developer.address}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{developer.xp.toLocaleString()} XP</p>
                      <p className="text-sm text-muted-foreground">{developer.contracts} contracts submitted</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verifiers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Verifiers</CardTitle>
              <CardDescription>
                Ranked by total XP earned from contract verifications and security reviews
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topVerifiers.map((verifier) => (
                  <div
                    key={verifier.rank}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8">{getRankIcon(verifier.rank)}</div>
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={verifier.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {verifier.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{verifier.name}</p>
                          <Badge className={getNFTBadgeColor(verifier.nftTier)}>{verifier.nftTier} Verifier</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{verifier.address}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">{verifier.xp.toLocaleString()} XP</p>
                      <p className="text-sm text-muted-foreground">{verifier.verifications} verifications completed</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rising" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Rising Stars</CardTitle>
              <CardDescription>Users with the highest XP gains this week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weeklyRisers.map((riser, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">{riser.name}</p>
                        <p className="text-sm text-muted-foreground">Current rank: #{riser.rank}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600">+{riser.xpGain} XP</p>
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        {riser.change} positions
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
