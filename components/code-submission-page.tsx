"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Upload, Code, FileText, Users, AlertCircle } from "lucide-react"
import Link from "next/link"

export function CodeSubmissionPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    difficulty: "",
    tags: "",
    code: "",
    documentation: "",
    testCases: "",
    license: "",
    allowCollaboration: false,
    requestVerification: false,
  })

  const [dragActive, setDragActive] = useState(false)

  const categories = ["DeFi", "NFT", "Governance", "Security", "Gaming", "Utility"]
  const difficulties = ["Beginner", "Intermediate", "Advanced"]
  const licenses = ["MIT", "Apache 2.0", "GPL v3", "BSD 3-Clause", "Custom"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Submitting contract:", formData)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData((prev) => ({ ...prev, code: event.target?.result as string }))
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/library">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Library
            </Button>
          </Link>

          <div>
            <h1 className="text-3xl font-bold">Submit Smart Contract</h1>
            <p className="text-muted-foreground">Share your Move smart contract with the community</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Basic Information
              </CardTitle>
              <CardDescription>Provide essential details about your smart contract</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Contract Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., DeFi Lending Protocol"
                  value={formData.title}
                  onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what your contract does, its key features, and use cases..."
                  value={formData.description}
                  onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                  rows={4}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty Level *</Label>
                  <Select
                    value={formData.difficulty}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, difficulty: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map((difficulty) => (
                        <SelectItem key={difficulty} value={difficulty}>
                          {difficulty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  placeholder="e.g., lending, defi, collateral (comma-separated)"
                  value={formData.tags}
                  onChange={(e) => setFormData((prev) => ({ ...prev, tags: e.target.value }))}
                />
                <p className="text-sm text-muted-foreground">Add relevant tags to help others discover your contract</p>
              </div>
            </CardContent>
          </Card>

          {/* Code Upload */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5" />
                Smart Contract Code
              </CardTitle>
              <CardDescription>Upload or paste your Move smart contract code</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">Drop your .move files here</p>
                <p className="text-muted-foreground mb-4">or click to browse files</p>
                <Button variant="outline">Choose Files</Button>
              </div>

              <div className="space-y-2">
                <Label htmlFor="code">Or paste your code directly</Label>
                <Textarea
                  id="code"
                  placeholder="module 0x1::MyContract {
    // Your Move code here
}"
                  value={formData.code}
                  onChange={(e) => setFormData((prev) => ({ ...prev, code: e.target.value }))}
                  rows={12}
                  className="font-mono text-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Documentation */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Documentation & Testing
              </CardTitle>
              <CardDescription>Help others understand and use your contract</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="documentation">Documentation</Label>
                <Textarea
                  id="documentation"
                  placeholder="Provide detailed documentation including:
- How to deploy the contract
- Function descriptions and parameters
- Usage examples
- Security considerations"
                  value={formData.documentation}
                  onChange={(e) => setFormData((prev) => ({ ...prev, documentation: e.target.value }))}
                  rows={8}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="testCases">Test Cases</Label>
                <Textarea
                  id="testCases"
                  placeholder="Include test cases or examples demonstrating your contract's functionality..."
                  value={formData.testCases}
                  onChange={(e) => setFormData((prev) => ({ ...prev, testCases: e.target.value }))}
                  rows={6}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="license">License</Label>
                <Select
                  value={formData.license}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, license: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select license" />
                  </SelectTrigger>
                  <SelectContent>
                    {licenses.map((license) => (
                      <SelectItem key={license} value={license}>
                        {license}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Submission Options */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Submission Options
              </CardTitle>
              <CardDescription>Configure how others can interact with your submission</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="collaboration"
                  checked={formData.allowCollaboration}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, allowCollaboration: checked as boolean }))
                  }
                />
                <Label
                  htmlFor="collaboration"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Allow collaborative editing and improvements
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="verification"
                  checked={formData.requestVerification}
                  onCheckedChange={(checked) =>
                    setFormData((prev) => ({ ...prev, requestVerification: checked as boolean }))
                  }
                />
                <Label
                  htmlFor="verification"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Request verification from expert reviewers
                </Label>
              </div>

              {formData.requestVerification && (
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Verification Process</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Your contract will be reviewed by expert verifiers. Verified contracts receive higher visibility
                        and trust scores in the community.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Link href="/library">
              <Button variant="outline">Cancel</Button>
            </Link>
            <Button type="submit" size="lg">
              Submit Contract
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
