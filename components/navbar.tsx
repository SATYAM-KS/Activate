"use client"

import { useState } from "react"
import Link from "next/link"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown, Code } from "lucide-react"

export function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<"developer" | "verifier" | null>(null)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl grid grid-cols-3 h-16 items-center px-4">
        {/* Logo section - left aligned */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Code className="h-4 w-4" />
            </div>
            <span className="font-bold text-lg">MoveHub</span>
          </Link>
        </div>

        {/* Navigation items - center aligned */}
        <div className="hidden lg:flex items-center justify-center gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              Smart Contracts <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/library">Browse Library</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/submit">Submit Code</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Templates</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              Verification <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/verification">Verification Queue</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Verified Contracts</DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/nft-verifier">Become Verifier</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              NFTs <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/nft-verifier">Mint Verifier NFT</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/nft-collection">My Collection</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>NFT Marketplace</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              Blockchain <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/blockchain">Blockchain Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Transaction History</DropdownMenuItem>
              <DropdownMenuItem>Network Stats</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              Rewards <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/rewards">XP & Tokens</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/leaderboard">Leaderboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/achievements">Achievements</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium hover:text-primary">
              Marketplace <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/marketplace">Talent Hub</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/jobs">Browse Jobs</Link>
              </DropdownMenuItem>
              <DropdownMenuItem>Post Job</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Auth section - right aligned */}
        <div className="flex items-center justify-end gap-4">
          {!isLoggedIn ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLoggedIn(true)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Sign In
              </button>
              <button
                onClick={() => {
                  setIsLoggedIn(true)
                  setUserRole("developer")
                }}
                className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
              >
                Connect Wallet
              </button>
            </div>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted hover:bg-muted/80">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-medium">0x</span>
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">0x1234...5678</div>
                  <div className="text-xs text-muted-foreground capitalize">{userRole}</div>
                </div>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="/profile">Profile</Link>
                </DropdownMenuItem>
                {userRole === "verifier" && (
                  <DropdownMenuItem asChild>
                    <Link href="/verifier-dashboard">Verifier Dashboard</Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsLoggedIn(false)}>Disconnect</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  )
}
