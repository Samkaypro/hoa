"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Edit2, Trash2, MessageSquare, Users, Eye, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function MessageDetailPage({ params }: { params: { id: string } }) {
  const [isEditing, setIsEditing] = useState(false)

  // Mock data - in a real app, this would come from a database
  const message = {
    id: params.id,
    title: "Pool Maintenance Schedule",
    content:
      "The community pool will be closed for maintenance on October 25-27. Thank you for your patience. During this time, the gym facilities will remain open for your use. We apologize for any inconvenience this may cause.",
    type: "announcement" as const,
    sentBy: "HOA Management",
    sentDate: "2024-10-18",
    recipients: "All Residents",
    readCount: 156,
    totalRecipients: 248,
    readRate: 63,
    engagementRate: 45,
    recipientGroups: [
      { name: "123 Oak Street", sent: 24, read: 18 },
      { name: "456 Maple Avenue", sent: 18, read: 14 },
      { name: "789 Pine Road", sent: 32, read: 22 },
      { name: "321 Elm Street", sent: 15, read: 9 },
      { name: "Other Properties", sent: 159, read: 93 },
    ],
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/communication">
          <Button variant="ghost" className="mb-6 text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Communication
          </Button>
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-primary" />
              {message.title}
            </h1>
            <p className="text-muted-foreground mt-2">
              Sent on {new Date(message.sentDate).toLocaleDateString()} by {message.sentBy}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(!isEditing)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Edit2 className="w-4 h-4" />
              Edit
            </Button>
            <Button variant="destructive" className="gap-2">
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </div>

        {/* Type Badge */}
        <div className="mb-6">
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            {message.type.charAt(0).toUpperCase() + message.type.slice(1)}
          </span>
        </div>

        {/* Message Content */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Message Content</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed">{message.content}</p>
          </CardContent>
        </Card>

        {/* Engagement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Recipients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{message.totalRecipients}</div>
              <p className="text-xs text-muted-foreground mt-1">{message.recipients}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary" />
                Read Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{message.readRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">
                {message.readCount} of {message.totalRecipients} read
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                Engagement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{message.engagementRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">interaction rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Recipient Breakdown */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recipient Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {message.recipientGroups.map((group, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{group.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {group.read} of {group.sent} read ({Math.round((group.read / group.sent) * 100)}%)
                    </p>
                  </div>
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${(group.read / group.sent) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
