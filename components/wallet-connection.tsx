"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Wallet, CheckCircle, AlertCircle, Copy, ExternalLink, Coins } from "lucide-react"

interface WalletInfo {
  address: string
  balance: string
  network: string
  isConnected: boolean
}

export function WalletConnection() {
  const [wallet, setWallet] = useState<WalletInfo | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connectWallet = async () => {
    setIsConnecting(true)
    setError(null)

    try {
      // Simulate wallet connection
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Mock wallet data
      const mockWallet: WalletInfo = {
        address: "0x1234567890abcdef1234567890abcdef12345678",
        balance: "234.56 APT",
        network: "Aptos Mainnet",
        isConnected: true,
      }

      setWallet(mockWallet)
    } catch (err) {
      setError("Failed to connect wallet. Please try again.")
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setWallet(null)
    setError(null)
  }

  const copyAddress = () => {
    if (wallet?.address) {
      navigator.clipboard.writeText(wallet.address)
    }
  }

  if (!wallet) {
    return (
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto p-3 rounded-full bg-primary/10 text-primary w-fit mb-4">
            <Wallet className="h-8 w-8" />
          </div>
          <CardTitle>Connect Your Aptos Wallet</CardTitle>
          <CardDescription>
            Connect your wallet to interact with smart contracts and manage your verifier NFTs
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <Alert className="border-red-200 bg-red-50 dark:bg-red-950/20">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-700 dark:text-red-300">{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-3">
            <h4 className="font-medium text-sm">Supported Wallets:</h4>
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant="outline"
                className="justify-start h-auto p-4 bg-transparent"
                onClick={connectWallet}
                disabled={isConnecting}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/petra-wallet.png" />
                    <AvatarFallback>PW</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="font-medium">Petra Wallet</p>
                    <p className="text-xs text-muted-foreground">Official Aptos wallet</p>
                  </div>
                </div>
              </Button>

              <Button
                variant="outline"
                className="justify-start h-auto p-4 bg-transparent"
                onClick={connectWallet}
                disabled={isConnecting}
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/martian-wallet.png" />
                    <AvatarFallback>MW</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="font-medium">Martian Wallet</p>
                    <p className="text-xs text-muted-foreground">Multi-chain wallet</p>
                  </div>
                </div>
              </Button>
            </div>
          </div>

          <Button onClick={connectWallet} disabled={isConnecting} className="w-full">
            {isConnecting ? (
              <>
                <Wallet className="h-4 w-4 mr-2 animate-pulse" />
                Connecting...
              </>
            ) : (
              <>
                <Wallet className="h-4 w-4 mr-2" />
                Connect Wallet
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-500" />
          Wallet Connected
        </CardTitle>
        <CardDescription>Your Aptos wallet is connected and ready for transactions</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Network:</span>
            <Badge variant="default">{wallet.network}</Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Balance:</span>
            <div className="flex items-center gap-1">
              <Coins className="h-4 w-4 text-yellow-500" />
              <span className="font-medium">{wallet.balance}</span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm text-muted-foreground">Address:</span>
            <div className="flex items-center gap-2 p-2 bg-muted rounded-lg">
              <code className="text-xs font-mono flex-1">
                {wallet.address.slice(0, 20)}...{wallet.address.slice(-8)}
              </code>
              <Button variant="ghost" size="sm" onClick={copyAddress}>
                <Copy className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="sm">
                <ExternalLink className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1 bg-transparent">
            <ExternalLink className="h-4 w-4 mr-2" />
            View on Explorer
          </Button>
          <Button variant="outline" onClick={disconnectWallet}>
            Disconnect
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
