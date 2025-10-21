"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, Mail, Phone, MapPin, Calendar } from "lucide-react"
import Link from "next/link"
import { AdminLayout } from "@/components/admin-layout"
import { useUser } from "@/contexts/user-context"

interface Resident {
  id: string
  name: string
  email: string
  phone: string
  property: string
  unit: string
  moveInDate: string
  status: "active" | "inactive" | "pending"
  emergencyContact: string
}

export default function ResidentsPage() {
  const { logout } = useUser()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [showAddForm, setShowAddForm] = useState(false)

  const [residents, setResidents] = useState<Resident[]>([
    {
      id: "1",
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "(555) 123-4567",
      property: "123 Oak Street",
      unit: "101",
      moveInDate: "2022-03-15",
      status: "active",
      emergencyContact: "Jane Smith",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "(555) 234-5678",
      property: "123 Oak Street",
      unit: "205",
      moveInDate: "2021-07-20",
      status: "active",
      emergencyContact: "Michael Johnson",
    },
    {
      id: "3",
      name: "Robert Williams",
      email: "r.williams@email.com",
      phone: "(555) 345-6789",
      property: "456 Maple Avenue",
      unit: "12",
      moveInDate: "2023-01-10",
      status: "active",
      emergencyContact: "Patricia Williams",
    },
    {
      id: "4",
      name: "Emily Davis",
      email: "emily.d@email.com",
      phone: "(555) 456-7890",
      property: "789 Pine Road",
      unit: "8",
      moveInDate: "2024-02-01",
      status: "pending",
      emergencyContact: "David Davis",
    },
  ])

  const filteredResidents = residents.filter((resident) => {
    const matchesSearch =
      resident.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resident.property.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || resident.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "pending":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <AdminLayout onLogout={logout}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Residents</h1>
          <p className="text-muted-foreground mt-2">Manage resident information and profiles</p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Resident
        </Button>
      </div>

        {/* Add Resident Form */}
        {showAddForm && (
          <AddResidentForm
            onClose={() => setShowAddForm(false)}
            onAdd={(resident) => setResidents([...residents, resident])}
          />
        )}

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search residents..."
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
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        {/* Residents Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Resident Directory</CardTitle>
            <CardDescription className="text-muted-foreground">
              {filteredResidents.length} resident{filteredResidents.length !== 1 ? "s" : ""} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Contact</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Property</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Move-In Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResidents.map((resident) => (
                    <tr key={resident.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-medium text-foreground">{resident.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="space-y-1">
                          <p className="text-sm text-foreground flex items-center gap-2">
                            <Mail className="w-4 h-4 text-primary" />
                            {resident.email}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            {resident.phone}
                          </p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-foreground flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          {resident.property} #{resident.unit}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-foreground flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-primary" />
                          {new Date(resident.moveInDate).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(resident.status)}`}
                        >
                          {resident.status.charAt(0).toUpperCase() + resident.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Link href={`/residents/${resident.id}`}>
                          <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                            View
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredResidents.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No residents found matching your search.</p>
              </div>
            )}
          </CardContent>
        </Card>
    </AdminLayout>
  )
}

function AddResidentForm({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (resident: Resident) => void
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
    unit: "",
    moveInDate: "",
    emergencyContact: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newResident: Resident = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      property: formData.property,
      unit: formData.unit,
      moveInDate: formData.moveInDate,
      status: "active",
      emergencyContact: formData.emergencyContact,
    }
    onAdd(newResident)
    onClose()
  }

  return (
    <Card className="bg-card border-border mb-6">
      <CardHeader>
        <CardTitle className="text-foreground">Add New Resident</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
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
              type="date"
              placeholder="Move-In Date"
              value={formData.moveInDate}
              onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="Emergency Contact"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Add Resident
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
