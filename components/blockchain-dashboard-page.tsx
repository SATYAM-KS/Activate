"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import {
  Blocks,
  ExternalLink,
  Copy,
  Search,
  CheckCircle,
  XCircle,
  Coins,
  Shield,
  Hash,
  Calendar,
  User,
  FileText,
  TrendingUp,
} from "lucide-react"

const onChainTransactions = [
  {
    id: "1",
    type: "verification_completed",
    hash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890",
    blockHeight: 12345678,
    timestamp: "2024-01-20T14:30:00Z",
    verifier: "security.expert",
    verifierAddress: "0x1234567890abcdef1234567890abcdef12345678",
    contract: "DeFi Lending Protocol",
    contractId: "defi-lending-protocol",
    status: "approved",
    reward: "5.0 APT",
    gasUsed: "0.001 APT",
  },
  {
    id: "2",
    type: "nft_minted",
    hash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890ab",
    blockHeight: 12345650,
    timestamp: "2024-01-19T10:15:00Z",
    verifier: "alex.dev",
    verifierAddress: "0x2345678901bcdef1234567890abcdef123456789",
    nftTier: "bronze",
    nftId: "#001",
    cost: "50.0 APT",
    gasUsed: "0.002 APT",
  },
  {
    id: "3",
    type: "verification_completed",
    hash: "0x3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890abcd",
    blockHeight: 12345620,
    timestamp: "2024-01-18T16:45:00Z",
    verifier: "community.mod",
    verifierAddress: "0x3456789012cdef1234567890abcdef1234567890",
    contract: "Simple Token Contract",
    contractId: "simple-token",
    status: "rejected",
    gasUsed: "0.001 APT",
  },
  {
    id: "4",
    type: "reward_distributed",
    hash: "0x4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
    blockHeight: 12345600,
    timestamp: "2024-01-17T12:20:00Z",
    recipient: "alex.dev",
    recipientAddress: "0x2345678901bcdef1234567890abcdef123456789",
    amount: "25.5 APT",
    reason: "Monthly verification rewards",
    gasUsed: "0.0005 APT",
  },
]

const blockchainStats = {
  totalTransactions: 1247,
  totalVerifications: 892,
  totalRewardsDistributed: "12,450.75 APT",
  totalNFTsMinted: 156,
  averageGasUsed: "0.0012 APT",
  networkHealth: "Excellent",
}

const recentBlocks = [
  {
    height: 12345678,
    hash: "0x1a2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890",
    timestamp: "2024-01-20T14:30:00Z",
    transactions: 45,
    verifications: 3,
  },
  {
    height: 12345677,
    hash: "0x2b3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890ab",
    timestamp: "2024-01-20T14:29:30Z",
    transactions: 38,
    verifications: 2,
  },
  {
    height: 12345676,
    hash: "0x3c4d5e6f7890abcdef1234567890abcdef1234567890abcdef1234567890abcd",
    timestamp: "2024-01-20T14:29:00Z",
    transactions: 52,
    verifications: 4,
  },
]

export function BlockchainDashboardPage() {
  const [activeTab, setActiveTab] = useState("transactions")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filteredTransactions = onChainTransactions.filter((tx) => {
    const matchesSearch =
      tx.hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.verifier?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.contract?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = selectedFilter === "all" || tx.type === selectedFilter

    return matchesSearch && matchesFilter
  })

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case "verification_completed":
        return Shield
      case "nft_minted":
        return Coins
      case "reward_distributed":
        return TrendingUp
      default:
        return FileText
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
              <Blocks className="h-8 w-8 text-primary" />
              Blockchain Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track on-chain verification events and platform transactions on Aptos
            </p>
          </div>

          <Button size="lg" variant="outline">
            <ExternalLink className="h-4 w-4 mr-2" />
            View on Aptos Explorer
          </Button>
        </div>

        {/* Blockchain Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Transactions</p>
                  <p className="text-2xl font-bold">{blockchainStats.totalTransactions.toLocaleString()}</p>
                </div>
                <Hash className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Verifications</p>
                  <p className="text-2xl font-bold">{blockchainStats.totalVerifications}</p>
                </div>
                <Shield className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Rewards Distributed</p>
                  <p className="text-2xl font-bold">{blockchainStats.totalRewardsDistributed}</p>
                </div>
                <Coins className="h-8 w-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">NFTs Minted</p>
                  <p className="text-2xl font-bold">{blockchainStats.totalNFTsMinted}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Network Status */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Blocks className="h-5 w-5" />
              Network Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Network Health</p>
                <Badge variant="default" className="bg-green-500">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {blockchainStats.networkHealth}
                </Badge>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Latest Block</p>
                <p className="font-mono text-sm">{recentBlocks[0].height.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-1">Avg Gas Used</p>
                <p className="font-mono text-sm">{blockchainStats.averageGasUsed}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="blocks">Recent Blocks</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="transactions" className="space-y-6 mt-8">
            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-4 p-4 bg-muted/30 rounded-lg">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by hash, verifier, or contract..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                {["all", "verification_completed", "nft_minted", "reward_distributed"].map((filter) => (
                  <Button
                    key={filter}
                    variant={selectedFilter === filter ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedFilter(filter)}
                  >
                    {filter.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                  </Button>
                ))}
              </div>
            </div>

            {/* Transactions List */}
            <div className="space-y-4">
              {filteredTransactions.map((tx) => {
                const TxIcon = getTransactionIcon(tx.type)

                return (
                  <Card key={tx.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <TxIcon className="h-5 w-5" />
                        </div>

                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant="outline" className="text-xs">
                                  {tx.type.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                                </Badge>
                                {tx.status && (
                                  <Badge variant={tx.status === "approved" ? "default" : "destructive"}>
                                    {tx.status === "approved" ? (
                                      <CheckCircle className="h-3 w-3 mr-1" />
                                    ) : (
                                      <XCircle className="h-3 w-3 mr-1" />
                                    )}
                                    {tx.status}
                                  </Badge>
                                )}
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-medium">Hash:</span>
                                  <code className="text-xs bg-muted px-2 py-1 rounded font-mono">
                                    {tx.hash.slice(0, 20)}...{tx.hash.slice(-8)}
                                  </code>
                                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(tx.hash)}>
                                    <Copy className="h-3 w-3" />
                                  </Button>
                                </div>

                                {tx.verifier && (
                                  <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">{tx.verifier}</span>
                                    <code className="text-xs text-muted-foreground">
                                      {tx.verifierAddress?.slice(0, 8)}...{tx.verifierAddress?.slice(-6)}
                                    </code>
                                  </div>
                                )}

                                {tx.contract && (
                                  <div className="flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm">{tx.contract}</span>
                                  </div>
                                )}

                                {tx.nftTier && (
                                  <div className="flex items-center gap-2">
                                    <Coins className="h-4 w-4 text-muted-foreground" />
                                    <span className="text-sm capitalize">
                                      {tx.nftTier} NFT {tx.nftId}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="text-right space-y-1">
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Calendar className="h-4 w-4" />
                                {new Date(tx.timestamp).toLocaleString()}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Block #{tx.blockHeight.toLocaleString()}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex items-center gap-4 text-sm">
                              {tx.reward && <span className="text-green-600 font-medium">+{tx.reward}</span>}
                              {tx.cost && <span className="text-red-600 font-medium">-{tx.cost}</span>}
                              {tx.amount && <span className="text-blue-600 font-medium">{tx.amount}</span>}
                              <span className="text-muted-foreground">Gas: {tx.gasUsed}</span>
                            </div>

                            <Button variant="ghost" size="sm">
                              <ExternalLink className="h-4 w-4 mr-1" />
                              View on Explorer
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredTransactions.length === 0 && (
              <div className="text-center py-12">
                <Hash className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No transactions found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria or filters</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="blocks" className="space-y-4 mt-8">
            <div className="space-y-4">
              {recentBlocks.map((block) => (
                <Card key={block.height} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Blocks className="h-5 w-5 text-primary" />
                          <span className="font-semibold">Block #{block.height.toLocaleString()}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Hash className="h-4 w-4 text-muted-foreground" />
                          <code className="text-sm bg-muted px-2 py-1 rounded font-mono">
                            {block.hash.slice(0, 20)}...{block.hash.slice(-8)}
                          </code>
                          <Button variant="ghost" size="sm" onClick={() => copyToClipboard(block.hash)}>
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {new Date(block.timestamp).toLocaleString()}
                        </div>
                      </div>

                      <div className="text-right space-y-2">
                        <div className="text-sm">
                          <span className="text-muted-foreground">Transactions: </span>
                          <span className="font-medium">{block.transactions}</span>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Verifications: </span>
                          <span className="font-medium text-primary">{block.verifications}</span>
                        </div>
                        <Button variant="ghost" size="sm">
                          <ExternalLink className="h-4 w-4 mr-1" />
                          View Block
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6 mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Volume</CardTitle>
                  <CardDescription>Daily transaction count over the past 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Transaction volume chart would go here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Verification Trends</CardTitle>
                  <CardDescription>Verification activity and success rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Verification trends chart would go here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Gas Usage</CardTitle>
                  <CardDescription>Average gas consumption by transaction type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Gas usage chart would go here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Reward Distribution</CardTitle>
                  <CardDescription>Total rewards distributed to verifiers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">Reward distribution chart would go here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
