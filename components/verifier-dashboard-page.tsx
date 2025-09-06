"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Shield, Trophy, Clock, CheckCircle, XCircle, Star, TrendingUp, Calendar, Award, Target } from "lucide-react"
import Link from "next/link"

const verifierStats = {
  totalReviews: 156,
  approvedReviews: 142,
  rejectedReviews: 14,
  averageReviewTime: "3.2 hours",
  currentStreak: 12,
  reputation: 4.8,
  rank: "Expert Verifier",
  nftLevel: "Gold",
  monthlyTarget: 50,
  monthlyCompleted: 34,
}

const recentReviews = [
  {
    id: "multi-sig-wallet-v3",
    title: "Multi-Signature Wallet v3",
    author: "security.dev",
    status: "approved",
    completedAt: "2 hours ago",
    reviewTime: "2.5 hours",
    difficulty: "Advanced",
  },
  {
    id: "nft-marketplace-v2",
    title: "NFT Marketplace v2",
    author: "nft.builder",
    status: "approved",
    completedAt: "1 day ago",
    reviewTime: "4.1 hours",
    difficulty: "Intermediate",
  },
  {
    id: "simple-token",
    title: "Simple Token Contract",
    author: "beginner.dev",
    status: "rejected",
    completedAt: "2 days ago",
    reviewTime: "1.8 hours",
    difficulty: "Beginner",
  },
]

const achievements = [
  {
    id: "speed_demon",
    title: "Speed Demon",
    description: "Complete 10 reviews in under 2 hours each",
    icon: Clock,
    earned: true,
    earnedAt: "2024-01-15",
  },
  {
    id: "security_expert",
    title: "Security Expert",
    description: "Find and report 5 critical security issues",
    icon: Shield,
    earned: true,
    earnedAt: "2024-01-10",
  },
  {
    id: "community_favorite",
    title: "Community Favorite",
    description: "Receive 50+ positive feedback ratings",
    icon: Star,
    earned: false,
    progress: 42,
  },
  {
    id: "streak_master",
    title: "Streak Master",
    description: "Maintain a 30-day review streak",
    icon: TrendingUp,
    earned: false,
    progress: 12,
  },
]

export function VerifierDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const approvalRate = (verifierStats.approvedReviews / verifierStats.totalReviews) * 100
  const monthlyProgress = (verifierStats.monthlyCompleted / verifierStats.monthlyTarget) * 100

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              Verifier Dashboard
            </h1>
            <p className="text-muted-foreground">Track your verification performance and achievements</p>
          </div>

          <div className="flex items-center gap-4">
            <Badge variant="default" className="px-3 py-1">
              <Award className="h-4 w-4 mr-1" />
              {verifierStats.rank}
            </Badge>
            <Badge variant="secondary" className="px-3 py-1">
              <Trophy className="h-4 w-4 mr-1" />
              {verifierStats.nftLevel} NFT
            </Badge>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Reviews</p>
                  <p className="text-2xl font-bold">{verifierStats.totalReviews}</p>
                </div>
                <Shield className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Approval Rate</p>
                  <p className="text-2xl font-bold">{approvalRate.toFixed(1)}%</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Review Time</p>
                  <p className="text-2xl font-bold">{verifierStats.averageReviewTime}</p>
                </div>
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Reputation</p>
                  <p className="text-2xl font-bold">{verifierStats.reputation}/5.0</p>
                </div>
                <Star className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="reviews">Recent Reviews</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5" />
                    Monthly Progress
                  </CardTitle>
                  <CardDescription>Track your monthly verification goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Reviews Completed</span>
                      <span>
                        {verifierStats.monthlyCompleted}/{verifierStats.monthlyTarget}
                      </span>
                    </div>
                    <Progress value={monthlyProgress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Current Streak</p>
                      <p className="text-lg font-semibold">{verifierStats.currentStreak} days</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Days Remaining</p>
                      <p className="text-lg font-semibold">18 days</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Jump to common verification tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Link href="/verification">
                    <Button className="w-full justify-start">
                      <Shield className="h-4 w-4 mr-2" />
                      View Verification Queue
                    </Button>
                  </Link>

                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Clock className="h-4 w-4 mr-2" />
                    My Active Reviews
                  </Button>

                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Trophy className="h-4 w-4 mr-2" />
                    Leaderboard
                  </Button>

                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Award className="h-4 w-4 mr-2" />
                    NFT Collection
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Performance Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Trends</CardTitle>
                <CardDescription>Your verification activity over the past 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Performance chart would go here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-4 mt-6">
            <div className="space-y-4">
              {recentReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{review.title}</h3>
                          <Badge variant="outline">{review.difficulty}</Badge>
                        </div>

                        <p className="text-sm text-muted-foreground">by {review.author}</p>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {review.completedAt}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {review.reviewTime}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {review.status === "approved" ? (
                          <Badge variant="default">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approved
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            <XCircle className="h-3 w-3 mr-1" />
                            Rejected
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-4 mt-6">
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
                          {achievement.earned && (
                            <Badge variant="default">
                              <Trophy className="h-3 w-3 mr-1" />
                              Earned
                            </Badge>
                          )}
                        </div>

                        <p className="text-sm text-muted-foreground">{achievement.description}</p>

                        {achievement.earned ? (
                          <p className="text-xs text-muted-foreground">Earned on {achievement.earnedAt}</p>
                        ) : achievement.progress !== undefined ? (
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Progress</span>
                              <span>{achievement.progress}/50</span>
                            </div>
                            <Progress value={(achievement.progress / 50) * 100} className="h-1" />
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-4 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Verification Preferences</CardTitle>
                <CardDescription>Configure your verification workflow and notifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Settings panel would be implemented here with options for:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1 ml-4">
                    <li>• Notification preferences</li>
                    <li>• Review assignment preferences</li>
                    <li>• Difficulty level preferences</li>
                    <li>• Category specializations</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export { VerifierDashboardPage as VerifierDashboardPageComponent }
