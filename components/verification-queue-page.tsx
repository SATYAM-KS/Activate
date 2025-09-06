"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Clock, AlertCircle, CheckCircle, XCircle, Shield, Calendar, User, Code, Eye } from "lucide-react"
import Link from "next/link"

const pendingContracts = [
  {
    id: "token-swap-amm",
    title: "Automated Market Maker",
    description: "AMM implementation with liquidity pools, swap functionality, and fee distribution.",
    author: "defi.expert",
    avatar: "/developer-avatar-2.png",
    submittedAt: "2 hours ago",
    priority: "high",
    category: "DeFi",
    difficulty: "Intermediate",
    estimatedReviewTime: "4-6 hours",
    tags: ["AMM", "Swap", "Intermediate"],
  },
  {
    id: "dao-treasury",
    title: "DAO Treasury Management",
    description: "Treasury management system with multi-sig controls and spending proposals.",
    author: "governance.dev",
    avatar: "/developer-avatar-3.png",
    submittedAt: "5 hours ago",
    priority: "medium",
    category: "Governance",
    difficulty: "Advanced",
    estimatedReviewTime: "6-8 hours",
    tags: ["DAO", "Treasury", "Advanced"],
  },
  {
    id: "nft-staking",
    title: "NFT Staking Protocol",
    description: "Stake NFTs to earn rewards with flexible lock periods and bonus multipliers.",
    author: "nft.builder",
    avatar: "/developer-avatar-1.png",
    submittedAt: "1 day ago",
    priority: "low",
    category: "NFT",
    difficulty: "Beginner",
    estimatedReviewTime: "2-3 hours",
    tags: ["NFT", "Staking", "Beginner"],
  },
]

const inReviewContracts = [
  {
    id: "defi-lending-v2",
    title: "DeFi Lending Protocol v2",
    description: "Enhanced lending protocol with flash loans and cross-chain compatibility.",
    author: "alex.dev",
    avatar: "/developer-avatar-1.png",
    reviewer: "security.expert",
    reviewerAvatar: "/developer-avatar-3.png",
    startedAt: "6 hours ago",
    estimatedCompletion: "2 hours",
    progress: 75,
    category: "DeFi",
    difficulty: "Advanced",
  },
]

const completedContracts = [
  {
    id: "multi-sig-wallet-v3",
    title: "Multi-Signature Wallet v3",
    description: "Enhanced multi-sig wallet with social recovery and time locks.",
    author: "security.dev",
    avatar: "/developer-avatar-2.png",
    reviewer: "aptos.team",
    reviewerAvatar: "/developer-avatar.png",
    completedAt: "2 days ago",
    status: "approved",
    category: "Security",
    difficulty: "Advanced",
  },
  {
    id: "simple-token",
    title: "Simple Token Contract",
    description: "Basic token implementation with mint and burn functionality.",
    author: "beginner.dev",
    avatar: "/developer-avatar-3.png",
    reviewer: "community.mod",
    reviewerAvatar: "/developer-avatar-1.png",
    completedAt: "3 days ago",
    status: "rejected",
    category: "Token",
    difficulty: "Beginner",
    rejectionReason: "Insufficient security measures and missing access controls",
  },
]

export function VerificationQueuePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPriority, setSelectedPriority] = useState("all")
  const [activeTab, setActiveTab] = useState("pending")

  const categories = ["all", "DeFi", "NFT", "Governance", "Security", "Token"]
  const priorities = ["all", "high", "medium", "low"]

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "text-green-600"
      case "rejected":
        return "text-red-600"
      default:
        return "text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              Verification Queue
            </h1>
            <p className="text-muted-foreground">Review and verify smart contracts submitted by the community</p>
          </div>

          <Link href="/verifier-dashboard">
            <Button size="lg">
              <User className="h-4 w-4 mr-2" />
              Verifier Dashboard
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold">{pendingContracts.length}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">In Review</p>
                  <p className="text-2xl font-bold">{inReviewContracts.length}</p>
                </div>
                <AlertCircle className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Approved Today</p>
                  <p className="text-2xl font-bold">12</p>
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
                  <p className="text-2xl font-bold">4.2h</p>
                </div>
                <Shield className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 p-4 bg-muted/30 rounded-lg">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contracts, authors, or descriptions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedPriority} onValueChange={setSelectedPriority}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                {priorities.map((priority) => (
                  <SelectItem key={priority} value={priority}>
                    {priority === "all" ? "All Priorities" : priority.charAt(0).toUpperCase() + priority.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending">Pending ({pendingContracts.length})</TabsTrigger>
            <TabsTrigger value="in-review">In Review ({inReviewContracts.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingContracts.map((contract) => (
                <Card key={contract.id} className="group hover:shadow-lg transition-all duration-200">
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Code className="h-5 w-5 text-primary" />
                        <Badge variant={getPriorityColor(contract.priority) as any}>
                          {contract.priority.toUpperCase()} PRIORITY
                        </Badge>
                      </div>
                      <Badge variant="outline">{contract.difficulty}</Badge>
                    </div>

                    <div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors">
                        {contract.title}
                      </CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed">{contract.description}</CardDescription>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {contract.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={contract.avatar || "/placeholder.svg"} />
                        <AvatarFallback>{contract.author[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{contract.author}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {contract.submittedAt}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {contract.estimatedReviewTime}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link href={`/verification/${contract.id}`} className="flex-1">
                        <Button className="w-full">
                          <Shield className="h-4 w-4 mr-2" />
                          Start Review
                        </Button>
                      </Link>
                      <Link href={`/contract/${contract.id}`}>
                        <Button variant="outline" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="in-review" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {inReviewContracts.map((contract) => (
                <Card key={contract.id} className="group hover:shadow-lg transition-all duration-200">
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-blue-500" />
                        <Badge variant="default">IN REVIEW</Badge>
                      </div>
                      <Badge variant="outline">{contract.difficulty}</Badge>
                    </div>

                    <div>
                      <CardTitle className="text-lg">{contract.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed">{contract.description}</CardDescription>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Review Progress</span>
                        <span>{contract.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${contract.progress}%` }}
                        />
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Author</p>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={contract.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{contract.author[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{contract.author}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Reviewer</p>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={contract.reviewerAvatar || "/placeholder.svg"} />
                            <AvatarFallback>{contract.reviewer[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{contract.reviewer}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Started {contract.startedAt}
                      </div>
                      <div className="flex items-center gap-1">
                        <AlertCircle className="h-4 w-4" />
                        ETA: {contract.estimatedCompletion}
                      </div>
                    </div>

                    <Link href={`/verification/${contract.id}`}>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Eye className="h-4 w-4 mr-2" />
                        View Review
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-4 mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {completedContracts.map((contract) => (
                <Card key={contract.id} className="group hover:shadow-lg transition-all duration-200">
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {contract.status === "approved" ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                        <Badge variant={contract.status === "approved" ? "default" : "destructive"}>
                          {contract.status.toUpperCase()}
                        </Badge>
                      </div>
                      <Badge variant="outline">{contract.difficulty}</Badge>
                    </div>

                    <div>
                      <CardTitle className="text-lg">{contract.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm leading-relaxed">{contract.description}</CardDescription>
                    </div>

                    {contract.status === "rejected" && contract.rejectionReason && (
                      <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg">
                        <p className="text-sm text-red-700 dark:text-red-300">
                          <strong>Rejection Reason:</strong> {contract.rejectionReason}
                        </p>
                      </div>
                    )}
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Author</p>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={contract.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{contract.author[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{contract.author}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Reviewer</p>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-5 w-5">
                            <AvatarImage src={contract.reviewerAvatar || "/placeholder.svg"} />
                            <AvatarFallback>{contract.reviewer[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{contract.reviewer}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Completed {contract.completedAt}
                    </div>

                    <Link href={`/contract/${contract.id}`}>
                      <Button variant="outline" className="w-full bg-transparent">
                        <Eye className="h-4 w-4 mr-2" />
                        View Contract
                      </Button>
                    </Link>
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
