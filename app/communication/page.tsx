"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, Send, Users, Calendar, Eye } from "lucide-react"
import Link from "next/link"
import { AdminLayout } from "@/components/admin-layout"
import { useUser } from "@/contexts/user-context"

interface Message {
  id: string
  title: string
  content: string
  type: "announcement" | "alert" | "notice"
  sentBy: string
  sentDate: string
  recipients: string
  readCount: number
  totalRecipients: number
}

export default function CommunicationPage() {
  const { logout } = useUser()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [showComposeForm, setShowComposeForm] = useState(false)

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      title: "Pool Maintenance Schedule",
      content: "The community pool will be closed for maintenance on October 25-27. Thank you for your patience.",
      type: "announcement",
      sentBy: "HOA Management",
      sentDate: "2024-10-18",
      recipients: "All Residents",
      readCount: 156,
      totalRecipients: 248,
    },
    {
      id: "2",
      title: "Urgent: Water Main Break",
      content:
        "A water main break has been detected in the north section. Emergency repairs are underway. Please conserve water.",
      type: "alert",
      sentBy: "HOA Management",
      sentDate: "2024-10-17",
      recipients: "All Residents",
      readCount: 242,
      totalRecipients: 248,
    },
    {
      id: "3",
      title: "Parking Lot Resurfacing",
      content:
        "The parking lot will be resurfaced starting November 1st. Please use alternative parking during this period.",
      type: "notice",
      sentBy: "HOA Management",
      sentDate: "2024-10-16",
      recipients: "All Residents",
      readCount: 189,
      totalRecipients: 248,
    },
    {
      id: "4",
      title: "Community Meeting - October 28",
      content: "You are invited to our monthly community meeting on October 28 at 7 PM in the community center.",
      type: "announcement",
      sentBy: "HOA Management",
      sentDate: "2024-10-15",
      recipients: "All Residents",
      readCount: 124,
      totalRecipients: 248,
    },
    {
      id: "5",
      title: "Trash Collection Changes",
      content: "Starting November 1st, trash collection will be on Thursdays instead of Wednesdays.",
      type: "notice",
      sentBy: "HOA Management",
      sentDate: "2024-10-14",
      recipients: "All Residents",
      readCount: 201,
      totalRecipients: 248,
    },
  ])

  const filteredMessages = messages.filter((message) => {
    const matchesSearch =
      message.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || message.type === filterType
    return matchesSearch && matchesType
  })

  const getTypeColor = (type: string) => {
    switch (type) {
      case "announcement":
        return "bg-blue-100 text-blue-800"
      case "alert":
        return "bg-red-100 text-red-800"
      case "notice":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "announcement":
        return "📢"
      case "alert":
        return "⚠️"
      case "notice":
        return "📋"
      default:
        return "💬"
    }
  }

  return (
    <AdminLayout onLogout={logout}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Communication</h1>
          <p className="text-muted-foreground mt-2">Send announcements and messages to residents</p>
        </div>
        <Button
          onClick={() => setShowComposeForm(!showComposeForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-4 h-4" />
          New Message
        </Button>
      </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{messages.length}</div>
              <p className="text-xs text-muted-foreground mt-1">sent this month</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Read Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">
                {Math.round(
                  messages.reduce((sum, m) => sum + (m.readCount / m.totalRecipients) * 100, 0) / messages.length,
                )}
                %
              </div>
              <p className="text-xs text-muted-foreground mt-1">of recipients</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Residents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">248</div>
              <p className="text-xs text-muted-foreground mt-1">subscribed</p>
            </CardContent>
          </Card>
        </div>

        {/* Compose Message Form */}
        {showComposeForm && (
          <ComposeMessageForm
            onClose={() => setShowComposeForm(false)}
            onSend={(message) => setMessages([message, ...messages])}
          />
        )}

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card border-border text-foreground"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Types</option>
            <option value="announcement">Announcements</option>
            <option value="alert">Alerts</option>
            <option value="notice">Notices</option>
          </select>
        </div>

        {/* Messages List */}
        <div className="space-y-4">
          {filteredMessages.map((message) => (
            <Link key={message.id} href={`/communication/${message.id}`}>
              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{getTypeIcon(message.type)}</span>
                        <h3 className="text-lg font-semibold text-foreground">{message.title}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(message.type)}`}>
                          {message.type.charAt(0).toUpperCase() + message.type.slice(1)}
                        </span>
                      </div>
                      <p className="text-muted-foreground mb-3 line-clamp-2">{message.content}</p>
                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-primary" />
                          <span>{message.recipients}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4 text-primary" />
                          <span>
                            {message.readCount}/{message.totalRecipients} read
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4 text-primary" />
                          <span>{new Date(message.sentDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Read Rate</p>
                        <p className="text-lg font-semibold text-foreground">
                          {Math.round((message.readCount / message.totalRecipients) * 100)}%
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredMessages.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No messages found matching your search.</p>
            </CardContent>
          </Card>
        )}
    </AdminLayout>
  )
}

function ComposeMessageForm({
  onClose,
  onSend,
}: {
  onClose: () => void
  onSend: (message: Message) => void
}) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    type: "announcement",
    recipients: "all",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newMessage: Message = {
      id: Date.now().toString(),
      title: formData.title,
      content: formData.content,
      type: formData.type as "announcement" | "alert" | "notice",
      sentBy: "HOA Management",
      sentDate: new Date().toISOString().split("T")[0],
      recipients: formData.recipients === "all" ? "All Residents" : formData.recipients,
      readCount: 0,
      totalRecipients: 248,
    }
    onSend(newMessage)
    onClose()
  }

  return (
    <Card className="bg-card border-border mb-6">
      <CardHeader>
        <CardTitle className="text-foreground">Compose New Message</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Message Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="announcement">Announcement</option>
              <option value="alert">Alert</option>
              <option value="notice">Notice</option>
            </select>
            <textarea
              placeholder="Message Content"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary md:col-span-2"
              rows={4}
              required
            />
            <select
              value={formData.recipients}
              onChange={(e) => setFormData({ ...formData, recipients: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Residents</option>
              <option value="property1">123 Oak Street</option>
              <option value="property2">456 Maple Avenue</option>
              <option value="property3">789 Pine Road</option>
            </select>
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-border text-foreground bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
