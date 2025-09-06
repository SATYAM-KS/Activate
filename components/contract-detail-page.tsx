"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  Code,
  Shield,
  Star,
  GitFork,
  MessageSquare,
  Eye,
  Calendar,
  Download,
  Share,
  Flag,
  ThumbsUp,
  Reply,
} from "lucide-react"
import Link from "next/link"

interface ContractDetailPageProps {
  contractId: string
}

// Mock data - in real app this would come from API
const contractData = {
  id: "defi-lending-protocol",
  title: "DeFi Lending Protocol",
  description:
    "A comprehensive lending and borrowing protocol with collateral management and liquidation mechanisms built for the Aptos blockchain.",
  author: "alex.dev",
  avatar: "/developer-avatar-1.png",
  verified: true,
  stars: 124,
  forks: 45,
  comments: 23,
  views: 1250,
  createdAt: "2024-01-15",
  updatedAt: "2 days ago",
  tags: ["DeFi", "Lending", "Advanced"],
  category: "DeFi",
  difficulty: "Advanced",
  license: "MIT",
  code: `module 0x1::LendingProtocol {
    use std::signer;
    use aptos_framework::coin;
    use aptos_framework::timestamp;

    struct LendingPool<phantom CoinType> has key {
        total_supply: u64,
        total_borrowed: u64,
        interest_rate: u64,
        last_update: u64,
    }

    struct UserPosition<phantom CoinType> has key {
        supplied: u64,
        borrowed: u64,
        collateral: u64,
    }

    public fun initialize_pool<CoinType>(
        admin: &signer,
        initial_rate: u64
    ) {
        let pool = LendingPool<CoinType> {
            total_supply: 0,
            total_borrowed: 0,
            interest_rate: initial_rate,
            last_update: timestamp::now_seconds(),
        };
        move_to(admin, pool);
    }

    public fun supply<CoinType>(
        user: &signer,
        amount: u64
    ) acquires LendingPool, UserPosition {
        // Implementation details...
    }

    public fun borrow<CoinType>(
        user: &signer,
        amount: u64
    ) acquires LendingPool, UserPosition {
        // Implementation details...
    }
}`,
  documentation: `# DeFi Lending Protocol

## Overview
This lending protocol allows users to supply assets to earn interest and borrow against their collateral.

## Key Features
- Supply assets to earn yield
- Borrow against collateral
- Automated liquidation system
- Dynamic interest rates

## Deployment Instructions
1. Deploy the module to your account
2. Initialize lending pools for supported assets
3. Set initial interest rates and parameters

## Security Considerations
- Collateral ratios are enforced
- Liquidation thresholds prevent bad debt
- Interest rate model prevents manipulation`,
  testCases: `#[test_only]
module 0x1::LendingProtocolTests {
    use 0x1::LendingProtocol;
    
    #[test(admin = @0x1)]
    fun test_initialize_pool(admin: signer) {
        LendingProtocol::initialize_pool<AptosCoin>(&admin, 500); // 5% APR
    }
    
    #[test(user = @0x2)]
    fun test_supply_and_borrow(user: signer) {
        // Test supply functionality
        LendingProtocol::supply<AptosCoin>(&user, 1000);
        
        // Test borrowing
        LendingProtocol::borrow<AptosCoin>(&user, 500);
    }
}`,
}

const comments = [
  {
    id: 1,
    author: "blockchain.dev",
    avatar: "/developer-avatar-2.png",
    content:
      "Excellent implementation! The liquidation mechanism is particularly well thought out. Have you considered adding flash loan functionality?",
    timestamp: "2 days ago",
    likes: 12,
    replies: [
      {
        id: 2,
        author: "alex.dev",
        avatar: "/developer-avatar-1.png",
        content: "Thanks! Flash loans are definitely on the roadmap. Working on the security model for that feature.",
        timestamp: "1 day ago",
        likes: 5,
      },
    ],
  },
  {
    id: 3,
    author: "security.expert",
    avatar: "/developer-avatar-3.png",
    content:
      "I noticed the interest rate calculation could be optimized. Would you be open to a pull request with some improvements?",
    timestamp: "3 days ago",
    likes: 8,
    replies: [],
  },
]

export function ContractDetailPage({ contractId }: ContractDetailPageProps) {
  const [newComment, setNewComment] = useState("")
  const [activeTab, setActiveTab] = useState("code")

  const handleStarToggle = () => {
    // Handle starring logic
  }

  const handleFork = () => {
    // Handle forking logic
  }

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      // Handle comment submission
      setNewComment("")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/library">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Library
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contract Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Code className="h-6 w-6 text-primary" />
                      {contractData.verified && <Shield className="h-5 w-5 text-accent" />}
                      <Badge variant={contractData.difficulty === "Advanced" ? "default" : "secondary"}>
                        {contractData.difficulty}
                      </Badge>
                    </div>

                    <div>
                      <CardTitle className="text-2xl mb-2">{contractData.title}</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        {contractData.description}
                      </CardDescription>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {contractData.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleStarToggle}>
                      <Star className="h-4 w-4 mr-1" />
                      {contractData.stars}
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleFork}>
                      <GitFork className="h-4 w-4 mr-1" />
                      Fork
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="docs">Documentation</TabsTrigger>
                <TabsTrigger value="tests">Tests</TabsTrigger>
                <TabsTrigger value="comments">Comments ({comments.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="code" className="space-y-4">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">Smart Contract Code</CardTitle>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                        <Button variant="outline" size="sm">
                          <Share className="h-4 w-4 mr-1" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{contractData.code}</code>
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="docs" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Documentation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none">
                      <pre className="whitespace-pre-wrap text-sm leading-relaxed">{contractData.documentation}</pre>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tests" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Test Cases</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                      <code>{contractData.testCases}</code>
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="comments" className="space-y-4">
                {/* New Comment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Add Comment</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Share your thoughts, ask questions, or provide feedback..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      rows={3}
                    />
                    <div className="flex justify-end">
                      <Button onClick={handleSubmitComment} disabled={!newComment.trim()}>
                        Post Comment
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <Card key={comment.id}>
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{comment.author[0].toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">{comment.author}</span>
                                <span className="text-xs text-muted-foreground">{comment.timestamp}</span>
                              </div>
                              <p className="text-sm leading-relaxed">{comment.content}</p>
                              <div className="flex items-center gap-4">
                                <Button variant="ghost" size="sm">
                                  <ThumbsUp className="h-4 w-4 mr-1" />
                                  {comment.likes}
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Reply className="h-4 w-4 mr-1" />
                                  Reply
                                </Button>
                              </div>
                            </div>
                          </div>

                          {/* Replies */}
                          {comment.replies.length > 0 && (
                            <div className="ml-11 space-y-3">
                              <Separator />
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="flex items-start gap-3">
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage src={reply.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>{reply.author[0].toUpperCase()}</AvatarFallback>
                                  </Avatar>
                                  <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-medium text-sm">{reply.author}</span>
                                      <span className="text-xs text-muted-foreground">{reply.timestamp}</span>
                                    </div>
                                    <p className="text-sm leading-relaxed">{reply.content}</p>
                                    <Button variant="ghost" size="sm">
                                      <ThumbsUp className="h-4 w-4 mr-1" />
                                      {reply.likes}
                                    </Button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Author</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={contractData.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{contractData.author[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{contractData.author}</p>
                    {contractData.verified && (
                      <Badge variant="outline" className="text-xs">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified Developer
                      </Badge>
                    )}
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline">
                  View Profile
                </Button>
              </CardContent>
            </Card>

            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-muted-foreground" />
                    <span>{contractData.stars} stars</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GitFork className="h-4 w-4 text-muted-foreground" />
                    <span>{contractData.forks} forks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <span>{contractData.comments} comments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-muted-foreground" />
                    <span>{contractData.views} views</span>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Created {contractData.createdAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span>Updated {contractData.updatedAt}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download Code
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <GitFork className="h-4 w-4 mr-2" />
                  Fork Contract
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Flag className="h-4 w-4 mr-2" />
                  Report Issue
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
