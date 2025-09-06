"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Shield, CheckCircle, XCircle, Clock, Calendar, MessageSquare } from "lucide-react"
import Link from "next/link"

interface VerificationDetailPageProps {
  contractId: string
}

// Mock data - in real app this would come from API
const contractData = {
  id: "token-swap-amm",
  title: "Automated Market Maker",
  description: "AMM implementation with liquidity pools, swap functionality, and fee distribution.",
  author: "defi.expert",
  avatar: "/developer-avatar-2.png",
  submittedAt: "2024-01-20T10:30:00Z",
  priority: "high",
  category: "DeFi",
  difficulty: "Intermediate",
  estimatedReviewTime: "4-6 hours",
  tags: ["AMM", "Swap", "Intermediate"],
  code: `module 0x1::AMM {
    use std::signer;
    use aptos_framework::coin;
    use aptos_framework::timestamp;

    struct LiquidityPool<phantom X, phantom Y> has key {
        reserve_x: u64,
        reserve_y: u64,
        total_supply: u64,
        fee_rate: u64, // basis points
    }

    struct LPToken<phantom X, phantom Y> has store {}

    public fun create_pool<X, Y>(
        admin: &signer,
        fee_rate: u64
    ) {
        let pool = LiquidityPool<X, Y> {
            reserve_x: 0,
            reserve_y: 0,
            total_supply: 0,
            fee_rate,
        };
        move_to(admin, pool);
    }

    public fun add_liquidity<X, Y>(
        user: &signer,
        amount_x: u64,
        amount_y: u64
    ): u64 acquires LiquidityPool {
        // Implementation details...
        0
    }

    public fun swap<X, Y>(
        user: &signer,
        amount_in: u64,
        min_amount_out: u64
    ): u64 acquires LiquidityPool {
        // Implementation details...
        0
    }
}`,
  documentation: `# Automated Market Maker (AMM)

## Overview
This AMM implementation provides decentralized trading functionality with constant product formula.

## Key Features
- Liquidity pool creation and management
- Token swapping with configurable fees
- LP token minting and burning
- Price impact calculation

## Security Considerations
- Slippage protection
- Reentrancy guards
- Access control for admin functions`,
  testCases: `#[test_only]
module 0x1::AMMTests {
    use 0x1::AMM;
    
    #[test(admin = @0x1)]
    fun test_create_pool(admin: signer) {
        AMM::create_pool<AptosCoin, USDC>(&admin, 30); // 0.3% fee
    }
}`,
}

const checklistItems = [
  { id: "code_quality", label: "Code Quality & Style", checked: false },
  { id: "security", label: "Security Best Practices", checked: false },
  { id: "documentation", label: "Documentation Completeness", checked: false },
  { id: "testing", label: "Test Coverage", checked: false },
  { id: "gas_optimization", label: "Gas Optimization", checked: false },
  { id: "error_handling", label: "Error Handling", checked: false },
  { id: "access_control", label: "Access Control", checked: false },
  { id: "upgrade_safety", label: "Upgrade Safety", checked: false },
]

export function VerificationDetailPage({ contractId }: VerificationDetailPageProps) {
  const [activeTab, setActiveTab] = useState("overview")
  const [checklist, setChecklist] = useState(checklistItems)
  const [reviewNotes, setReviewNotes] = useState("")
  const [verificationStatus, setVerificationStatus] = useState<"pending" | "approved" | "rejected">("pending")
  const [rejectionReason, setRejectionReason] = useState("")

  const handleChecklistChange = (id: string, checked: boolean) => {
    setChecklist((prev) => prev.map((item) => (item.id === id ? { ...item, checked } : item)))
  }

  const handleSubmitVerification = () => {
    // Handle verification submission
    console.log("Submitting verification:", {
      contractId,
      status: verificationStatus,
      checklist,
      notes: reviewNotes,
      rejectionReason,
    })
  }

  const completedItems = checklist.filter((item) => item.checked).length
  const progressPercentage = (completedItems / checklist.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/verification">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Queue
            </Button>
          </Link>

          <div className="flex-1">
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              Contract Verification
            </h1>
            <p className="text-muted-foreground">Review and verify: {contractData.title}</p>
          </div>

          <Badge variant={contractData.priority === "high" ? "destructive" : "default"}>
            {contractData.priority.toUpperCase()} PRIORITY
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contract Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{contractData.title}</CardTitle>
                    <CardDescription>{contractData.description}</CardDescription>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={contractData.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{contractData.author[0].toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{contractData.author}</span>
                      </div>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        Submitted {new Date(contractData.submittedAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {contractData.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Badge variant="outline">{contractData.difficulty}</Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="code">Code Review</TabsTrigger>
                <TabsTrigger value="docs">Documentation</TabsTrigger>
                <TabsTrigger value="tests">Tests</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Contract Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium">Category:</span> {contractData.category}
                      </div>
                      <div>
                        <span className="font-medium">Difficulty:</span> {contractData.difficulty}
                      </div>
                      <div>
                        <span className="font-medium">Est. Review Time:</span> {contractData.estimatedReviewTime}
                      </div>
                      <div>
                        <span className="font-medium">Priority:</span> {contractData.priority}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-medium mb-2">Description</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">{contractData.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="code" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Smart Contract Code</CardTitle>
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
            </Tabs>
          </div>

          {/* Verification Sidebar */}
          <div className="space-y-6">
            {/* Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Verification Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Completed</span>
                    <span>
                      {completedItems}/{checklist.length}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Verification Checklist */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Verification Checklist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {checklist.map((item) => (
                  <div key={item.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={item.id}
                      checked={item.checked}
                      onCheckedChange={(checked) => handleChecklistChange(item.id, checked as boolean)}
                    />
                    <Label
                      htmlFor={item.id}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {item.label}
                    </Label>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Review Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Review Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Add detailed review notes, feedback, and recommendations..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  rows={6}
                />
              </CardContent>
            </Card>

            {/* Verification Decision */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Verification Decision</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select value={verificationStatus} onValueChange={(value: any) => setVerificationStatus(value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-orange-500" />
                          Pending Review
                        </div>
                      </SelectItem>
                      <SelectItem value="approved">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          Approved
                        </div>
                      </SelectItem>
                      <SelectItem value="rejected">
                        <div className="flex items-center gap-2">
                          <XCircle className="h-4 w-4 text-red-500" />
                          Rejected
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {verificationStatus === "rejected" && (
                  <div className="space-y-2">
                    <Label htmlFor="rejection-reason">Rejection Reason</Label>
                    <Textarea
                      id="rejection-reason"
                      placeholder="Explain why this contract was rejected..."
                      value={rejectionReason}
                      onChange={(e) => setRejectionReason(e.target.value)}
                      rows={3}
                    />
                  </div>
                )}

                <Button
                  className="w-full"
                  onClick={handleSubmitVerification}
                  disabled={verificationStatus === "pending"}
                >
                  {verificationStatus === "approved" && <CheckCircle className="h-4 w-4 mr-2" />}
                  {verificationStatus === "rejected" && <XCircle className="h-4 w-4 mr-2" />}
                  Submit Verification
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
