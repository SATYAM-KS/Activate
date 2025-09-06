"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Star, Coins, Gift, TrendingUp, Award, Zap, Target } from "lucide-react"

export function RewardsPage() {
  const [userXP] = useState(2450)
  const [userLevel] = useState(8)
  const [nextLevelXP] = useState(3000)
  const [totalTokens] = useState(1250)
  const [pendingRewards] = useState(75)

  const achievements = [
    {
      id: 1,
      name: "First Contract",
      description: "Submit your first smart contract",
      xp: 100,
      completed: true,
      icon: "🎯",
    },
    {
      id: 2,
      name: "Code Reviewer",
      description: "Complete 10 contract verifications",
      xp: 500,
      completed: true,
      icon: "🔍",
    },
    {
      id: 3,
      name: "Community Helper",
      description: "Help 5 developers with comments",
      xp: 200,
      completed: true,
      icon: "🤝",
    },
    {
      id: 4,
      name: "Security Expert",
      description: "Find 3 security vulnerabilities",
      xp: 750,
      completed: false,
      icon: "🛡️",
    },
    {
      id: 5,
      name: "NFT Collector",
      description: "Own 5 different verifier NFTs",
      xp: 300,
      completed: false,
      icon: "🎨",
    },
    {
      id: 6,
      name: "Top Contributor",
      description: "Reach top 10 on leaderboard",
      xp: 1000,
      completed: false,
      icon: "👑",
    },
  ]

  const recentActivities = [
    { action: "Contract Verification", xp: 150, tokens: 25, time: "2 hours ago" },
    { action: "Code Submission", xp: 100, tokens: 15, time: "1 day ago" },
    { action: "Achievement Unlocked", xp: 200, tokens: 30, time: "2 days ago" },
    { action: "Community Help", xp: 50, tokens: 10, time: "3 days ago" },
  ]

  const levelBenefits = [
    { level: 10, benefit: "Gold Verifier NFT Access", unlocked: false },
    { level: 15, benefit: "Priority Verification Queue", unlocked: false },
    { level: 20, benefit: "Custom Profile Badge", unlocked: false },
    { level: 25, benefit: "Exclusive Airdrop Access", unlocked: false },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Rewards & Incentives</h1>
        <p className="text-muted-foreground">Track your progress, earn XP, and unlock exclusive rewards</p>
      </div>

      {/* User Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Level</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userLevel}</div>
            <p className="text-xs text-muted-foreground">
              {userXP} / {nextLevelXP} XP
            </p>
            <Progress value={(userXP / nextLevelXP) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total XP</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userXP.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+150 this week</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">MOVE Tokens</CardTitle>
            <Coins className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTokens}</div>
            <p className="text-xs text-muted-foreground">+{pendingRewards} pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Achievements</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {achievements.filter((a) => a.completed).length}/{achievements.length}
            </div>
            <p className="text-xs text-muted-foreground">3 unlocked this month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="benefits">Level Benefits</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* XP Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  XP Progress
                </CardTitle>
                <CardDescription>Your experience points growth over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Level {userLevel}</span>
                    <span className="text-sm text-muted-foreground">Level {userLevel + 1}</span>
                  </div>
                  <Progress value={(userXP / nextLevelXP) * 100} className="h-3" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{userXP} XP</span>
                    <span>{nextLevelXP - userXP} XP to next level</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pending Rewards */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5" />
                  Pending Rewards
                </CardTitle>
                <CardDescription>Claim your earned tokens and bonuses</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">Weekly Bonus</p>
                      <p className="text-sm text-muted-foreground">Active participation reward</p>
                    </div>
                    <Badge variant="secondary">+50 MOVE</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">Verification Streak</p>
                      <p className="text-sm text-muted-foreground">5 days in a row</p>
                    </div>
                    <Badge variant="secondary">+25 MOVE</Badge>
                  </div>
                  <Button className="w-full">
                    <Coins className="h-4 w-4 mr-2" />
                    Claim All Rewards ({pendingRewards} MOVE)
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={achievement.completed ? "border-primary" : ""}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="text-2xl">{achievement.icon}</div>
                    {achievement.completed && <Badge variant="default">Completed</Badge>}
                  </div>
                  <CardTitle className="text-lg">{achievement.name}</CardTitle>
                  <CardDescription>{achievement.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">+{achievement.xp} XP</span>
                    {achievement.completed ? (
                      <Badge variant="outline" className="text-green-600 border-green-600">
                        <Award className="h-3 w-3 mr-1" />
                        Unlocked
                      </Badge>
                    ) : (
                      <Badge variant="outline">
                        <Target className="h-3 w-3 mr-1" />
                        In Progress
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activities" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
              <CardDescription>Your latest XP and token earning activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Zap className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-green-600">+{activity.xp} XP</p>
                      <p className="text-sm text-muted-foreground">+{activity.tokens} MOVE</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Level Benefits</CardTitle>
              <CardDescription>Unlock exclusive features and rewards as you level up</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {levelBenefits.map((benefit, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-10 w-10 rounded-full flex items-center justify-center ${
                          benefit.unlocked ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Trophy className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-medium">Level {benefit.level}</p>
                        <p className="text-sm text-muted-foreground">{benefit.benefit}</p>
                      </div>
                    </div>
                    <Badge variant={benefit.unlocked ? "default" : "outline"}>
                      {benefit.unlocked ? "Unlocked" : "Locked"}
                    </Badge>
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
