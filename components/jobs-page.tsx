"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MapPin, Clock, Users, Shield, Filter, Star } from "lucide-react"

export function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const allJobs = [
    {
      id: 1,
      title: "Senior Move Developer",
      company: "Aptos Labs",
      logo: "/developer-avatar.png",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $180k",
      posted: "2 days ago",
      skills: ["Move", "Rust", "Smart Contracts", "DeFi"],
      description:
        "Join our core team building the future of blockchain infrastructure. You'll work on critical protocol improvements and help shape the Move ecosystem.",
      applicants: 23,
      verified: true,
      rating: 4.8,
    },
    {
      id: 2,
      title: "Blockchain Security Auditor",
      company: "CertiK",
      logo: "/developer-avatar-1.png",
      location: "New York, NY",
      type: "Full-time",
      salary: "$100k - $150k",
      posted: "1 week ago",
      skills: ["Security Auditing", "Move", "Solidity", "Formal Verification"],
      description:
        "Lead security audits for major DeFi protocols and smart contracts. Help secure billions in TVL across multiple blockchain ecosystems.",
      applicants: 15,
      verified: true,
      rating: 4.9,
    },
    {
      id: 3,
      title: "DeFi Protocol Developer",
      company: "Pontem Network",
      logo: "/developer-avatar.png",
      location: "Remote",
      type: "Contract",
      salary: "$80 - $120/hour",
      posted: "3 days ago",
      skills: ["Move", "DeFi", "AMM", "Liquidity Pools"],
      description:
        "Build innovative DeFi protocols on the Aptos blockchain. Work with cutting-edge AMM designs and yield farming mechanisms.",
      applicants: 31,
      verified: false,
      rating: 4.6,
    },
    {
      id: 4,
      title: "Move Language Instructor",
      company: "Blockchain Academy",
      logo: "/developer-avatar-1.png",
      location: "San Francisco, CA",
      type: "Part-time",
      salary: "$60 - $80/hour",
      posted: "5 days ago",
      skills: ["Move", "Teaching", "Curriculum Development", "Mentoring"],
      description:
        "Teach Move programming to the next generation of blockchain developers. Create course materials and mentor students.",
      applicants: 8,
      verified: true,
      rating: 4.7,
    },
    {
      id: 5,
      title: "Smart Contract QA Engineer",
      company: "Martian Wallet",
      logo: "/developer-avatar.png",
      location: "Remote",
      type: "Full-time",
      salary: "$90k - $130k",
      posted: "1 week ago",
      skills: ["Testing", "Move", "Automation", "CI/CD"],
      description:
        "Ensure the quality and security of our wallet's smart contract integrations. Build comprehensive testing frameworks.",
      applicants: 19,
      verified: true,
      rating: 4.5,
    },
    {
      id: 6,
      title: "Blockchain Infrastructure Engineer",
      company: "Hippo Labs",
      logo: "/developer-avatar-1.png",
      location: "Remote",
      type: "Full-time",
      salary: "$110k - $160k",
      posted: "4 days ago",
      skills: ["Move", "DevOps", "Kubernetes", "Monitoring"],
      description:
        "Build and maintain the infrastructure powering our DeFi aggregation protocol. Scale systems to handle millions of transactions.",
      applicants: 27,
      verified: false,
      rating: 4.4,
    },
  ]

  const categories = [
    { name: "All Jobs", count: allJobs.length },
    { name: "Development", count: 4 },
    { name: "Security", count: 2 },
    { name: "Infrastructure", count: 1 },
    { name: "Education", count: 1 },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Job Opportunities</h1>
        <p className="text-muted-foreground">Discover exciting career opportunities in the Move ecosystem</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((category) => (
                <div
                  key={category.name}
                  className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-muted cursor-pointer"
                >
                  <span className="text-sm font-medium">{category.name}</span>
                  <Badge variant="secondary">{category.count}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Job Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Full-time", "Contract", "Part-time", "Internship"].map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <input type="checkbox" id={type} className="rounded" />
                  <label htmlFor={type} className="text-sm font-medium cursor-pointer">
                    {type}
                  </label>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Location</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Remote", "San Francisco", "New York", "London"].map((location) => (
                <div key={location} className="flex items-center space-x-2">
                  <input type="checkbox" id={location} className="rounded" />
                  <label htmlFor={location} className="text-sm font-medium cursor-pointer">
                    {location}
                  </label>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Job Listings */}
        <div className="lg:col-span-3 space-y-4">
          {allJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={job.logo || "/placeholder.svg"} />
                      <AvatarFallback>{job.company[0]}</AvatarFallback>
                    </Avatar>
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
                          <Star className="h-4 w-4 text-yellow-500" />
                          {job.rating}
                        </div>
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
                  <div className="flex gap-2">
                    <Button variant="outline">Save</Button>
                    <Button>Apply Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
