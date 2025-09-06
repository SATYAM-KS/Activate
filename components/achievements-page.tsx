"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Star, Shield, Code, Users, Zap, Award } from "lucide-react"

export function AchievementsPage() {
  const [filter, setFilter] = useState("all")

  const achievements = [
    {
      id: 1,
      category: "development",
      name: "First Steps",
      description: "Submit your first smart contract to the platform",
      xp: 100,
      rarity: "common",
      completed: true,
      progress: 100,
      maxProgress: 1,
      icon: "🎯",
      unlockedDate: "2024-01-15",
    },
    {
      id: 2,
      category: "development",
      name: "Code Warrior",
      description: "Submit 10 smart contracts",
      xp: 500,
      rarity: "uncommon",
      completed: true,
      progress: 10,
      maxProgress: 10,
      icon: "⚔️",
      unlockedDate: "2024-02-20",
    },
    {
      id: 3,
      category: "development",
      name: "Master Developer",
      description: "Submit 50 smart contracts",
      xp: 2000,
      rarity: "rare",
      completed: false,
      progress: 23,
      maxProgress: 50,
      icon: "👑",
      unlockedDate: null,
    },
    {
      id: 4,
      category: "verification",
      name: "Sharp Eye",
      description: "Complete your first contract verification",
      xp: 150,
      rarity: "common",
      completed: true,
      progress: 100,
      maxProgress: 1,
      icon: "👁️",
      unlockedDate: "2024-01-20",
    },
    {
      id: 5,
      category: "verification",
      name: "Security Guardian",
      description: "Find and report 5 security vulnerabilities",
      xp: 1000,
      rarity: "rare",
      completed: false,
      progress: 2,
      maxProgress: 5,
      icon: "🛡️",
      unlockedDate: null,
    },
    {
      id: 6,
      category: "community",
      name: "Helper",
      description: "Help 10 developers with comments and feedback",
      xp: 300,
      rarity: "uncommon",
      completed: true,
      progress: 10,
      maxProgress: 10,
      icon: "🤝",
      unlockedDate: "2024-02-10",
    },
    {
      id: 7,
      category: "community",
      name: "Mentor",
      description: "Help 50 developers with detailed feedback",
      xp: 1500,
      rarity: "epic",
      completed: false,
      progress: 18,
      maxProgress: 50,
      icon: "🎓",
      unlockedDate: null,
    },
    {
      id: 8,
      category: "special",
      name: "NFT Collector",
      description: "Own verifier NFTs from all three tiers",
      xp: 750,
      rarity: "rare",
      completed: false,
      progress: 1,
      maxProgress: 3,
      icon: "🎨",
      unlockedDate: null,
    },
    {
      id: 9,
      category: "special",
      name: "Blockchain Pioneer",
      description: "Be among the first 100 users on the platform",
      xp: 500,
      rarity: "legendary",
      completed: true,
      progress: 100,
      maxProgress: 1,
      icon: "🚀",
      unlockedDate: "2024-01-01",
    },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "uncommon":
        return "bg-green-100 text-green-800 border-green-300"
      case "rare":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "epic":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "legendary":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "development":
        return <Code className="h-4 w-4" />
      case "verification":
        return <Shield className="h-4 w-4" />
      case "community":
        return <Users className="h-4 w-4" />
      case "special":
        return <Star className="h-4 w-4" />
      default:
        return <Trophy className="h-4 w-4" />
    }
  }

  const filteredAchievements = achievements.filter((achievement) => {
    if (filter === "all") return true
    if (filter === "completed") return achievement.completed
    if (filter === "in-progress") return !achievement.completed
    return achievement.category === filter
  })

  const completedCount = achievements.filter((a) => a.completed).length
  const totalXP = achievements.filter((a) => a.completed).reduce((sum, a) => sum + a.xp, 0)

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Achievements</h1>
        <p className="text-muted-foreground">Track your progress and unlock exclusive rewards</p>
      </div>

      {/* Achievement Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {completedCount}/{achievements.length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((completedCount / achievements.length) * 100)}% completion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total XP Earned</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalXP.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From completed achievements</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rarest Achievement</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Legendary</div>
            <p className="text-xs text-muted-foreground">Blockchain Pioneer</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="community">Community</TabsTrigger>
          <TabsTrigger value="special">Special</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((achievement) => (
              <Card
                key={achievement.id}
                className={`transition-all hover:shadow-md ${
                  achievement.completed ? "border-primary bg-primary/5" : ""
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="text-2xl">{achievement.icon}</div>
                      {getCategoryIcon(achievement.category)}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                      {achievement.completed && (
                        <Badge variant="default" className="text-xs">
                          Completed
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{achievement.name}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">Progress</span>
                    <span className="text-muted-foreground">
                      {achievement.progress}/{achievement.maxProgress}
                    </span>
                  </div>
                  <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-primary">+{achievement.xp} XP</span>
                    {achievement.completed && achievement.unlockedDate && (
                      <span className="text-xs text-muted-foreground">
                        Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {["completed", "in-progress", "development", "verification", "community", "special"].map((tabValue) => (
          <TabsContent key={tabValue} value={tabValue} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements
                .filter((achievement) => {
                  if (tabValue === "completed") return achievement.completed
                  if (tabValue === "in-progress") return !achievement.completed
                  return achievement.category === tabValue
                })
                .map((achievement) => (
                  <Card
                    key={achievement.id}
                    className={`transition-all hover:shadow-md ${
                      achievement.completed ? "border-primary bg-primary/5" : ""
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="text-2xl">{achievement.icon}</div>
                          {getCategoryIcon(achievement.category)}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                          {achievement.completed && (
                            <Badge variant="default" className="text-xs">
                              Completed
                            </Badge>
                          )}
                        </div>
                      </div>
                      <CardTitle className="text-lg">{achievement.name}</CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Progress</span>
                        <span className="text-muted-foreground">
                          {achievement.progress}/{achievement.maxProgress}
                        </span>
                      </div>
                      <Progress value={(achievement.progress / achievement.maxProgress) * 100} className="h-2" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-primary">+{achievement.xp} XP</span>
                        {achievement.completed && achievement.unlockedDate && (
                          <span className="text-xs text-muted-foreground">
                            Unlocked {new Date(achievement.unlockedDate).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
