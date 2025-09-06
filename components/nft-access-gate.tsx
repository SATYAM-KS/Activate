"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, Lock, Zap, AlertCircle } from "lucide-react"
import Link from "next/link"

interface NFTAccessGateProps {
  requiredTier?: "bronze" | "silver" | "gold"
  requiredNFTs?: string[]
  children: React.ReactNode
  fallbackContent?: React.ReactNode
}

// Mock function to check NFT ownership - in real app this would query blockchain
const checkNFTOwnership = async (requiredTier: string) => {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock user having bronze NFT
  const userNFTs = ["bronze"]

  const tierHierarchy = { bronze: 1, silver: 2, gold: 3 }
  const userHighestTier = Math.max(...userNFTs.map((nft) => tierHierarchy[nft as keyof typeof tierHierarchy] || 0))
  const requiredTierLevel = tierHierarchy[requiredTier as keyof typeof tierHierarchy] || 0

  return userHighestTier >= requiredTierLevel
}

export function NFTAccessGate({
  requiredTier = "bronze",
  requiredNFTs,
  children,
  fallbackContent,
}: NFTAccessGateProps) {
  const [hasAccess, setHasAccess] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const checkAccess = async () => {
      setIsChecking(true)
      try {
        const access = await checkNFTOwnership(requiredTier)
        setHasAccess(access)
      } catch (error) {
        setHasAccess(false)
      } finally {
        setIsChecking(false)
      }
    }

    checkAccess()
  }, [requiredTier, requiredNFTs])

  if (isChecking) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center space-y-4">
          <Shield className="h-12 w-12 text-primary mx-auto animate-pulse" />
          <p className="text-muted-foreground">Verifying NFT access...</p>
        </div>
      </div>
    )
  }

  if (hasAccess) {
    return <>{children}</>
  }

  if (fallbackContent) {
    return <>{fallbackContent}</>
  }

  return (
    <div className="flex items-center justify-center p-8">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto p-3 rounded-full bg-destructive/10 text-destructive w-fit mb-4">
            <Lock className="h-8 w-8" />
          </div>
          <CardTitle>NFT Access Required</CardTitle>
          <CardDescription>
            You need a {requiredTier} tier verifier NFT or higher to access this feature
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <strong>Required:</strong> {requiredTier.charAt(0).toUpperCase() + requiredTier.slice(1)} Verifier NFT
            </AlertDescription>
          </Alert>

          <div className="space-y-3">
            <h4 className="font-medium text-sm">What you get with {requiredTier} tier:</h4>
            <ul className="text-sm space-y-1 text-muted-foreground">
              {requiredTier === "bronze" && (
                <>
                  <li>• Verify beginner-level contracts</li>
                  <li>• Access to verification queue</li>
                  <li>• Basic reputation tracking</li>
                </>
              )}
              {requiredTier === "silver" && (
                <>
                  <li>• Verify intermediate contracts</li>
                  <li>• Priority queue access</li>
                  <li>• Advanced analytics dashboard</li>
                  <li>• Higher reward multipliers</li>
                </>
              )}
              {requiredTier === "gold" && (
                <>
                  <li>• Verify all contract types</li>
                  <li>• Exclusive high-value contracts</li>
                  <li>• Governance voting rights</li>
                  <li>• Revenue sharing program</li>
                </>
              )}
            </ul>
          </div>

          <div className="flex gap-2">
            <Link href="/nft-verifier" className="flex-1">
              <Button className="w-full">
                <Zap className="h-4 w-4 mr-2" />
                Mint NFT
              </Button>
            </Link>
            <Link href="/nft-collection">
              <Button variant="outline">
                <Shield className="h-4 w-4 mr-2" />
                My NFTs
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
