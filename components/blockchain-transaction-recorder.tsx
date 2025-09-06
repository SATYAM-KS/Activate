"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, AlertCircle, ExternalLink, Hash } from "lucide-react"

interface TransactionRecorderProps {
  transactionType: "verification" | "nft_mint" | "reward_distribution"
  data: any
  onComplete?: (txHash: string) => void
}

export function BlockchainTransactionRecorder({ transactionType, data, onComplete }: TransactionRecorderProps) {
  const [status, setStatus] = useState<
    "idle" | "preparing" | "signing" | "broadcasting" | "confirming" | "success" | "error"
  >("idle")
  const [txHash, setTxHash] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const recordTransaction = async () => {
    try {
      setStatus("preparing")
      setProgress(20)

      // Simulate transaction preparation
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setStatus("signing")
      setProgress(40)

      // Simulate wallet signing
      await new Promise((resolve) => setTimeout(resolve, 1500))

      setStatus("broadcasting")
      setProgress(60)

      // Simulate transaction broadcasting
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const mockTxHash = "0x" + Math.random().toString(16).substr(2, 64)
      setTxHash(mockTxHash)

      setStatus("confirming")
      setProgress(80)

      // Simulate confirmation wait
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setStatus("success")
      setProgress(100)

      if (onComplete) {
        onComplete(mockTxHash)
      }
    } catch (err) {
      setStatus("error")
      setError("Transaction failed. Please try again.")
    }
  }

  const getTransactionTitle = () => {
    switch (transactionType) {
      case "verification":
        return "Record Verification on Blockchain"
      case "nft_mint":
        return "Mint Verifier NFT"
      case "reward_distribution":
        return "Distribute Rewards"
      default:
        return "Record Transaction"
    }
  }

  const getTransactionDescription = () => {
    switch (transactionType) {
      case "verification":
        return `Record verification of "${data.contractTitle}" by ${data.verifier} on Aptos blockchain`
      case "nft_mint":
        return `Mint ${data.tier} verifier NFT for enhanced platform privileges`
      case "reward_distribution":
        return `Distribute ${data.amount} APT rewards to ${data.recipient}`
      default:
        return "Record transaction on blockchain for transparency"
    }
  }

  const getStatusMessage = () => {
    switch (status) {
      case "preparing":
        return "Preparing transaction..."
      case "signing":
        return "Please sign the transaction in your wallet"
      case "broadcasting":
        return "Broadcasting transaction to network..."
      case "confirming":
        return "Waiting for blockchain confirmation..."
      case "success":
        return "Transaction recorded successfully!"
      case "error":
        return error || "Transaction failed"
      default:
        return "Ready to record on blockchain"
    }
  }

  const getStatusIcon = () => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "error":
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case "idle":
        return <Hash className="h-5 w-5 text-primary" />
      default:
        return <Clock className="h-5 w-5 text-blue-500 animate-spin" />
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {getStatusIcon()}
          {getTransactionTitle()}
        </CardTitle>
        <CardDescription>{getTransactionDescription()}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Transaction Details */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm">Transaction Details:</h4>
          <div className="bg-muted/50 p-3 rounded-lg space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Type:</span>
              <Badge variant="outline">{transactionType.replace("_", " ").toUpperCase()}</Badge>
            </div>

            {transactionType === "verification" && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Contract:</span>
                  <span>{data.contractTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Verifier:</span>
                  <span>{data.verifier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge variant={data.status === "approved" ? "default" : "destructive"}>{data.status}</Badge>
                </div>
              </>
            )}

            {transactionType === "nft_mint" && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">NFT Tier:</span>
                  <span className="capitalize">{data.tier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost:</span>
                  <span>{data.cost} APT</span>
                </div>
              </>
            )}

            {transactionType === "reward_distribution" && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recipient:</span>
                  <span>{data.recipient}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount:</span>
                  <span className="text-green-600">{data.amount} APT</span>
                </div>
              </>
            )}

            <div className="flex justify-between">
              <span className="text-muted-foreground">Estimated Gas:</span>
              <span>~0.001 APT</span>
            </div>
          </div>
        </div>

        {/* Progress */}
        {status !== "idle" && status !== "error" && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Status Message */}
        <Alert className={status === "error" ? "border-red-200 bg-red-50 dark:bg-red-950/20" : ""}>
          {getStatusIcon()}
          <AlertDescription className={status === "error" ? "text-red-700 dark:text-red-300" : ""}>
            {getStatusMessage()}
          </AlertDescription>
        </Alert>

        {/* Transaction Hash */}
        {txHash && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm">Transaction Hash:</h4>
            <div className="flex items-center gap-2 p-2 bg-muted rounded-lg">
              <code className="text-xs font-mono flex-1">{txHash}</code>
              <Button variant="ghost" size="sm">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {status === "idle" && (
            <Button onClick={recordTransaction} className="flex-1">
              <Hash className="h-4 w-4 mr-2" />
              Record on Blockchain
            </Button>
          )}

          {status === "success" && txHash && (
            <Button variant="outline" className="flex-1 bg-transparent">
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Aptos Explorer
            </Button>
          )}

          {status === "error" && (
            <Button onClick={recordTransaction} variant="outline" className="flex-1 bg-transparent">
              Try Again
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
