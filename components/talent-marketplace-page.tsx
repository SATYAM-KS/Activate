"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MapPin, Clock, DollarSign, Users, Star, Trophy, Shield, Briefcase, Filter } from "lucide-react"

export function TalentMarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const featuredJobs = [
    {
      id: 1,
      title: "Senior Move Developer",
      company: "Aptos Labs",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $180k",
      posted: "2 days ago",
      skills: ["Move", "Rust", "Smart Contracts", "DeFi"],
      description: "Join our core team building the future of blockchain infrastructure...",
      applicants: 23,
      verified: true,
    },
    {
      id: 2,
      title: "Blockchain Security Auditor",
      company: "CertiK",
      location: "New York, NY",
      type: "Full-time",
      salary: "$100k - $150k",
      posted: "1 week ago",
      skills: ["Security Auditing", "Move", "Solidity", "Formal Verification"],
      description: "Lead security audits for major DeFi protocols and smart contracts...",
      applicants: 15,
      verified: true,
    },
    {
      id: 3,
      title: "DeFi Protocol Developer",
      company: "Pontem Network",
      location: "Remote",
      type: "Contract",
      salary: "$80 - $120/hour",
      posted: "3 days ago",
      skills: ["Move", "DeFi", "AMM", "Liquidity Pools"],
      description: "Build innovative DeFi protocols on the Aptos blockchain...",
      applicants: 31,
      verified: false,
    },
  ]

  const topDevelopers = [
    {
      address: "0x1234...5678",
      name: "Alex Chen",
      title: "Senior Move Developer",
      xp: 15420,
      level: 25,
      contracts: 45,
      verifications: 12,
      skills: ["Move", "Rust", "DeFi", "Smart Contracts"],
      hourlyRate: "$85/hour",
      availability: "Available",
      rating: 4.9,
      reviews: 28,
      avatar: "/developer-avatar.png",
      nftTier: "Gold",
    },
    {
      address: "0x2345...6789",
      name: "Sarah Kim",
      title: "Blockchain Security Expert",
      xp: 12890,
      level: 22,
      contracts: 38,
      verifications: 89,
      skills: ["Security Auditing", "Move", "Formal Verification"],
      hourlyRate: "$95/hour",
      availability: "Available",
      rating: 4.8,
      reviews: 34,
      avatar: "/developer-avatar-1.png",
      nftTier: "Gold",
    },
    {
      address: "0x3456...7890",
      name: "Mike Johnson",
      title: "Full-Stack Blockchain Developer",
      xp: 11250,
      level: 20,
      contracts: 32,
      verifications: 5,
      skills: ["Move", "React", "Node.js", "Web3"],
      hourlyRate: "$70/hour",
      availability: "Busy",
      rating: 4.7,
      reviews: 19,
      avatar: "/developer-avatar.png",
      nftTier: "Silver",
    },
  ]

  const marketplaceStats = [
    { label: "Active Jobs", value: "247", icon: Briefcase },
    { label: "Developers", value: "1,247", icon: Users },
    { label: "Successful Hires", value: "89", icon: Trophy },
    { label: "Avg. Salary", value: "$125k", icon: DollarSign },
  ]

  const getNFTBadgeColor = (tier: string) => {
    switch (tier) {
      case "Gold":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "Silver":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "Bronze":
        return "bg-amber-100 text-amber-800 border-amber-300"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Talent Marketplace</h1>
        <p className="text-muted-foreground">
          Connect with top Move developers and find your next blockchain opportunity
        </p>
      </div>

      {/* Marketplace Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {marketplaceStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs, skills, or companies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" className="flex items-center gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="jobs" className="space-y-6">
        <TabsList>
          <TabsTrigger value="jobs">Job Opportunities</TabsTrigger>
          <TabsTrigger value="developers">Top Developers</TabsTrigger>
          <TabsTrigger value="post-job">Post a Job</TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="space-y-6">
          <div className="space-y-4">
            {featuredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-xl">{job.title}</CardTitle>
                        {job.verified && (
                          <Badge variant="default" className="bg-green-100 text-green-800 border-green-300">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="font-medium">{job.company}</span>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.posted}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg text-green-600">{job.salary}</p>
                      <p className="text-sm text-muted-foreground">{job.type}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {job.applicants} applicants
                    </div>
                    <Button>Apply Now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="developers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {topDevelopers.map((developer) => (
              <Card key={developer.address} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={developer.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {developer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-lg">{developer.name}</CardTitle>
                        <Badge className={getNFTBadgeColor(developer.nftTier)}>{developer.nftTier} Verifier</Badge>
                      </div>
                      <p className="text-muted-foreground mb-2">{developer.title}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          {developer.rating} ({developer.reviews})
                        </div>
                        <Badge
                          variant={developer.availability === "Available" ? "default" : "secondary"}
                          className={
                            developer.availability === "Available" ? "bg-green-100 text-green-800 border-green-300" : ""
                          }
                        >
                          {developer.availability}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Level & XP</p>
                      <p className="font-medium">
                        Level {developer.level} • {developer.xp.toLocaleString()} XP
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Rate</p>
                      <p className="font-medium text-green-600">{developer.hourlyRate}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Contracts</p>
                      <p className="font-medium">{developer.contracts} submitted</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Verifications</p>
                      <p className="font-medium">{developer.verifications} completed</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {developer.skills.map((skill) => (
                        <Badge key={skill} variant="outline">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild className="flex-1">
                      <Link href={`/profile/${developer.address}`}>View Profile</Link>
                    </Button>
                    <Button variant="outline">Contact</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="post-job" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Post a Job Opportunity</CardTitle>
              <CardDescription>Connect with top Move developers and blockchain talent</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Title</label>
                    <Input placeholder="e.g. Senior Move Developer" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Company</label>
                    <Input placeholder="Your company name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Location</label>
                    <Input placeholder="Remote, New York, etc." />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Job Type</label>
                    <Input placeholder="Full-time, Contract, Part-time" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Salary Range</label>
                    <Input placeholder="$100k - $150k or $80/hour" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Required Skills</label>
                    <Input placeholder="Move, Rust, Smart Contracts..." />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Experience Level</label>
                    <Input placeholder="Junior, Mid-level, Senior" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Application Deadline</label>
                    <Input type="date" />
                  </div>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Job Description</label>
                <textarea
                  className="w-full min-h-[120px] px-3 py-2 border border-input bg-background rounded-md text-sm"
                  placeholder="Describe the role, responsibilities, and what you're looking for..."
                />
              </div>
              <div className="flex gap-4">
                <Button className="flex-1">Post Job (0.1 APT)</Button>
                <Button variant="outline">Save Draft</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
