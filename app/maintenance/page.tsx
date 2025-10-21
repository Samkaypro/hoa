"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, Wrench, AlertTriangle, CheckCircle, Clock, User, MapPin, Calendar } from "lucide-react"
import Link from "next/link"
import { AdminLayout } from "@/components/admin-layout"
import { useUser } from "@/contexts/user-context"

interface MaintenanceRequest {
  id: string
  title: string
  description: string
  property: string
  unit: string
  reportedBy: string
  reportedDate: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "open" | "in-progress" | "completed" | "cancelled"
  assignedTo?: string
  completedDate?: string
}

export default function MaintenancePage() {
  const { logout } = useUser()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [showAddForm, setShowAddForm] = useState(false)

  const [requests, setRequests] = useState<MaintenanceRequest[]>([
    {
      id: "1",
      title: "Leaky Faucet",
      description: "Kitchen faucet is dripping constantly",
      property: "123 Oak Street",
      unit: "101",
      reportedBy: "John Smith",
      reportedDate: "2024-10-15",
      priority: "low",
      status: "completed",
      assignedTo: "Mike Johnson",
      completedDate: "2024-10-18",
    },
    {
      id: "2",
      title: "Roof Leak",
      description: "Water leaking from ceiling in bedroom",
      property: "456 Maple Avenue",
      unit: "12",
      reportedBy: "Robert Williams",
      reportedDate: "2024-10-16",
      priority: "urgent",
      status: "in-progress",
      assignedTo: "Sarah Davis",
    },
    {
      id: "3",
      title: "Broken Door Lock",
      description: "Front door lock not working properly",
      property: "789 Pine Road",
      unit: "8",
      reportedBy: "Emily Davis",
      reportedDate: "2024-10-17",
      priority: "high",
      status: "open",
    },
    {
      id: "4",
      title: "HVAC Maintenance",
      description: "Annual HVAC system inspection and maintenance",
      property: "123 Oak Street",
      unit: "205",
      reportedBy: "Sarah Johnson",
      reportedDate: "2024-10-14",
      priority: "medium",
      status: "completed",
      assignedTo: "Tom Wilson",
      completedDate: "2024-10-17",
    },
    {
      id: "5",
      title: "Parking Lot Pothole",
      description: "Large pothole in parking lot near entrance",
      property: "123 Oak Street",
      unit: "Common Area",
      reportedBy: "John Smith",
      reportedDate: "2024-10-16",
      priority: "high",
      status: "open",
    },
  ])

  const filteredRequests = requests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.reportedBy.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || request.status === filterStatus
    const matchesPriority = filterPriority === "all" || request.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const stats = {
    open: requests.filter((r) => r.status === "open").length,
    inProgress: requests.filter((r) => r.status === "in-progress").length,
    completed: requests.filter((r) => r.status === "completed").length,
    urgent: requests.filter((r) => r.priority === "urgent").length,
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-blue-100 text-blue-800"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <AlertTriangle className="w-4 h-4" />
      case "in-progress":
        return <Clock className="w-4 h-4" />
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <AdminLayout onLogout={logout}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Maintenance Tracking</h1>
          <p className="text-muted-foreground mt-2">Manage maintenance requests and work orders</p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-4 h-4" />
          New Request
        </Button>
      </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-blue-500" />
                Open
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.open}</div>
              <p className="text-xs text-muted-foreground mt-1">requests</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-500" />
                In Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.inProgress}</div>
              <p className="text-xs text-muted-foreground mt-1">requests</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.completed}</div>
              <p className="text-xs text-muted-foreground mt-1">requests</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                Urgent
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.urgent}</div>
              <p className="text-xs text-muted-foreground mt-1">requests</p>
            </CardContent>
          </Card>
        </div>

        {/* Add Request Form */}
        {showAddForm && (
          <AddMaintenanceForm
            onClose={() => setShowAddForm(false)}
            onAdd={(request) => setRequests([...requests, request])}
          />
        )}

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <div className="flex-1 min-w-64 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-card border-border text-foreground"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="all">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        {/* Maintenance Requests Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRequests.map((request) => (
            <Link key={request.id} href={`/maintenance/${request.id}`}>
              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-foreground flex items-center gap-2">
                        <Wrench className="w-5 h-5 text-primary" />
                        {request.title}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground mt-1">{request.description}</CardDescription>
                    </div>
                    <div className="flex flex-col gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(request.priority)}`}
                      >
                        {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 justify-center ${getStatusColor(request.status)}`}
                      >
                        {getStatusIcon(request.status)}
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-foreground">
                      {request.property} {request.unit !== "Common Area" && `#${request.unit}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-primary" />
                    <span className="text-foreground">Reported by: {request.reportedBy}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{new Date(request.reportedDate).toLocaleDateString()}</span>
                  </div>
                  {request.assignedTo && (
                    <div className="pt-2 border-t border-border">
                      <p className="text-xs text-muted-foreground">Assigned to: {request.assignedTo}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No maintenance requests found matching your search.</p>
            </CardContent>
          </Card>
        )}
    </AdminLayout>
  )
}

function AddMaintenanceForm({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (request: MaintenanceRequest) => void
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    property: "",
    unit: "",
    reportedBy: "",
    priority: "medium",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newRequest: MaintenanceRequest = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      property: formData.property,
      unit: formData.unit,
      reportedBy: formData.reportedBy,
      reportedDate: new Date().toISOString().split("T")[0],
      priority: formData.priority as "low" | "medium" | "high" | "urgent",
      status: "open",
    }
    onAdd(newRequest)
    onClose()
  }

  return (
    <Card className="bg-card border-border mb-6">
      <CardHeader>
        <CardTitle className="text-foreground">Create Maintenance Request</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent</option>
            </select>
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary md:col-span-2"
              rows={3}
              required
            />
            <input
              type="text"
              placeholder="Property Address"
              value={formData.property}
              onChange={(e) => setFormData({ ...formData, property: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="Unit Number"
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="Reported By"
              value={formData.reportedBy}
              onChange={(e) => setFormData({ ...formData, reportedBy: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Create Request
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
