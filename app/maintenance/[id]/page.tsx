"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowLeft,
  Edit2,
  Trash2,
  Wrench,
  MapPin,
  User,
  Calendar,
  AlertTriangle,
  Clock,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"

export default function MaintenanceDetailPage({ params }: { params: { id: string } }) {
  const [isEditing, setIsEditing] = useState(false)
  const [status, setStatus] = useState<"open" | "in-progress" | "completed">("in-progress")

  // Mock data - in a real app, this would come from a database
  const request = {
    id: params.id,
    title: "Roof Leak",
    description: "Water leaking from ceiling in bedroom during heavy rain",
    property: "456 Maple Avenue",
    unit: "12",
    reportedBy: "Robert Williams",
    reportedDate: "2024-10-16",
    priority: "urgent" as const,
    status: "in-progress" as const,
    assignedTo: "Sarah Davis",
    estimatedCompletion: "2024-10-20",
    notes: "Contractor has been scheduled. Waiting for parts to arrive.",
    history: [
      { date: "2024-10-16", action: "Request created", user: "Robert Williams" },
      { date: "2024-10-16", action: "Assigned to Sarah Davis", user: "Admin" },
      { date: "2024-10-17", action: "Status changed to In Progress", user: "Sarah Davis" },
    ],
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "bg-blue-100 text-blue-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "urgent":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (s: string) => {
    switch (s) {
      case "open":
        return <AlertTriangle className="w-5 h-5" />
      case "in-progress":
        return <Clock className="w-5 h-5" />
      case "completed":
        return <CheckCircle className="w-5 h-5" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/maintenance">
          <Button variant="ghost" className="mb-6 text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Maintenance
          </Button>
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Wrench className="w-8 h-8 text-primary" />
              {request.title}
            </h1>
            <p className="text-muted-foreground mt-2">{request.description}</p>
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

        {/* Status and Priority */}
        <div className="flex gap-4 mb-8">
          <div className="flex items-center gap-2">
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 ${getPriorityColor(request.priority)}`}
            >
              {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)} Priority
            </span>
          </div>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Request Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Request Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-foreground font-medium">
                    {request.property}, Unit {request.unit}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Reported By</p>
                  <p className="text-foreground font-medium">{request.reportedBy}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Reported Date</p>
                  <p className="text-foreground font-medium">{new Date(request.reportedDate).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground">Assigned To</p>
                <p className="text-foreground font-medium">{request.assignedTo}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Estimated Completion</p>
                <p className="text-foreground font-medium">
                  {new Date(request.estimatedCompletion).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Current Status</p>
                <div className="flex items-center gap-2 mt-1">
                  {getStatusIcon(status)}
                  <span className="text-foreground font-medium">
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notes */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground">{request.notes}</p>
          </CardContent>
        </Card>

        {/* History */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Activity History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {request.history.map((entry, index) => (
                <div key={index} className="flex gap-4 pb-3 border-b border-border last:border-b-0">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{entry.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(entry.date).toLocaleDateString()} by {entry.user}
                    </p>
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
