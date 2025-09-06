"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Plus, Code, Shield, Star, GitFork, MessageSquare, Calendar, Eye } from "lucide-react"
import Link from "next/link"

const contracts = [
  {
    id: "defi-lending-protocol",
    title: "DeFi Lending Protocol",
    description:
      "A comprehensive lending and borrowing protocol with collateral management and liquidation mechanisms.",
    author: "alex.dev",
    avatar: "/developer-avatar-1.png",
    verified: true,
    stars: 124,
    forks: 45,
    comments: 23,
    views: 1250,
    updatedAt: "2 days ago",
    tags: ["DeFi", "Lending", "Advanced"],
    category: "DeFi",
    difficulty: "Advanced",
  },
  {
    id: "nft-marketplace-contract",
    title: "NFT Marketplace Contract",
    description: "Full-featured NFT marketplace with royalties, auctions, and batch operations support.",
    author: "sarah.blockchain",
    avatar: "/developer-avatar-2.png",
    verified: true,
    stars: 89,
    forks: 32,
    comments: 18,
    views: 890,
    updatedAt: "1 week ago",
    tags: ["NFT", "Marketplace", "Intermediate"],
    category: "NFT",
    difficulty: "Intermediate",
  },
  {
    id: "token-staking-system",
    title: "Token Staking System",
    description: "Flexible staking contract with multiple reward pools and time-locked staking options.",
    author: "mike.aptos",
    avatar: "/developer-avatar-3.png",
    verified: false,
    stars: 67,
    forks: 28,
    comments: 12,
    views: 650,
    updatedAt: "3 days ago",
    tags: ["Staking", "Rewards", "Beginner"],
    category: "DeFi",
    difficulty: "Beginner",
  },
  {
    id: "dao-governance",
    title: "DAO Governance Contract",
    description: "Decentralized governance system with proposal creation, voting, and execution mechanisms.",
    author: "dao.builder",
    avatar: "/developer-avatar.png",
    verified: true,
    stars: 156,
    forks: 67,
    comments: 34,
    views: 1890,
    updatedAt: "5 days ago",
    tags: ["DAO", "Governance", "Advanced"],
    category: "Governance",
    difficulty: "Advanced",
  },
  {
    id: "multi-sig-wallet",
    title: "Multi-Signature Wallet",
    description: "Secure multi-signature wallet implementation with configurable threshold and owner management.",
    author: "security.dev",
    avatar: "/developer-avatar-1.png",
    verified: true,
    stars: 98,
    forks: 41,
    comments: 19,
    views: 1120,
    updatedAt: "1 day ago",
    tags: ["Security", "Wallet", "Intermediate"],
    category: "Security",
    difficulty: "Intermediate",
  },
  {
    id: "token-swap",
    title: "Automated Market Maker",
    description: "AMM implementation with liquidity pools, swap functionality, and fee distribution.",
    author: "defi.expert",
    avatar: "/developer-avatar-2.png",
    verified: false,
    stars: 73,
    forks: 29,
    comments: 15,
    views: 780,
    updatedAt: "4 days ago",
    tags: ["AMM", "Swap", "Intermediate"],
    category: "DeFi",
    difficulty: "Intermediate",
  },
]

export function CodeLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [sortBy, setSortBy] = useState("recent")

  const categories = ["all", "DeFi", "NFT", "Governance", "Security"]
  const difficulties = ["all", "Beginner", "Intermediate", "Advanced"]

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || contract.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || contract.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const sortedContracts = [...filteredContracts].sort((a, b) => {
    switch (sortBy) {
      case "stars":
        return b.stars - a.stars
      case "forks":
        return b.forks - a.forks
      case "views":
        return b.views - a.views
      default:
        return 0 // Keep original order for "recent"
    }
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Smart Contract Library</h1>
            <p className="text-muted-foreground">
              Discover, learn from, and contribute to high-quality Move smart contracts
            </p>
          </div>

          <Link href="/submit">
            <Button size="lg">
              <Plus className="h-4 w-4 mr-2" />
              Submit Contract
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 p-4 bg-muted/30 rounded-lg">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search contracts, tags, or descriptions..."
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

            <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map((difficulty) => (
                  <SelectItem key={difficulty} value={difficulty}>
                    {difficulty === "all" ? "All Levels" : difficulty}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Most Recent</SelectItem>
                <SelectItem value="stars">Most Starred</SelectItem>
                <SelectItem value="forks">Most Forked</SelectItem>
                <SelectItem value="views">Most Viewed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {sortedContracts.length} of {contracts.length} contracts
          </p>
        </div>

        {/* Contract Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedContracts.map((contract) => (
            <Link key={contract.id} href={`/contract/${contract.id}`}>
              <Card className="group hover:shadow-lg transition-all duration-200 cursor-pointer h-full">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Code className="h-5 w-5 text-primary" />
                      {contract.verified && <Shield className="h-4 w-4 text-accent" />}
                    </div>
                    <Badge
                      variant={
                        contract.difficulty === "Advanced"
                          ? "default"
                          : contract.difficulty === "Intermediate"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {contract.difficulty}
                    </Badge>
                  </div>

                  <div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors line-clamp-2">
                      {contract.title}
                    </CardTitle>
                    <CardDescription className="mt-2 text-sm leading-relaxed line-clamp-3">
                      {contract.description}
                    </CardDescription>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {contract.tags.slice(0, 3).map((tag) => (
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
                    {contract.verified && (
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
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
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      {contract.views}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    Updated {contract.updatedAt}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {sortedContracts.length === 0 && (
          <div className="text-center py-12">
            <Code className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No contracts found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search criteria or browse all contracts</p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setSelectedDifficulty("all")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
