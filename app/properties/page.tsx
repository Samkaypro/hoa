"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, MapPin, Home, DollarSign, Users } from "lucide-react"
import Link from "next/link"
import { AdminLayout } from "@/components/admin-layout"
import { useUser } from "@/contexts/user-context"

interface Property {
  id: string
  address: string
  type: string
  units: number
  residents: number
  value: number
  status: "active" | "maintenance" | "vacant"
}

export default function PropertiesPage() {
  const { logout } = useUser()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [showAddForm, setShowAddForm] = useState(false)

  const [properties, setProperties] = useState<Property[]>([
    {
      id: "1",
      address: "123 Oak Street",
      type: "Apartment Complex",
      units: 24,
      residents: 22,
      value: 2400000,
      status: "active",
    },
    {
      id: "2",
      address: "456 Maple Avenue",
      type: "Townhouse Community",
      units: 18,
      residents: 16,
      value: 1800000,
      status: "active",
    },
    {
      id: "3",
      address: "789 Pine Road",
      type: "Single Family Homes",
      units: 32,
      residents: 28,
      value: 3200000,
      status: "active",
    },
    {
      id: "4",
      address: "321 Elm Street",
      type: "Mixed Use",
      units: 15,
      residents: 12,
      value: 1500000,
      status: "maintenance",
    },
  ])

  const filteredProperties = properties.filter((prop) => {
    const matchesSearch =
      prop.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.type.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || prop.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800"
      case "vacant":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <AdminLayout onLogout={logout}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Properties</h1>
          <p className="text-muted-foreground mt-2">Manage all properties in your HOA</p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Property
        </Button>
      </div>

        {/* Add Property Form */}
        {showAddForm && (
          <AddPropertyForm
            onClose={() => setShowAddForm(false)}
            onAdd={(prop) => setProperties([...properties, prop])}
          />
        )}

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search properties..."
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
            <option value="maintenance">Maintenance</option>
            <option value="vacant">Vacant</option>
          </select>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <Link key={property.id} href={`/properties/${property.id}`}>
              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-foreground flex items-center gap-2">
                        <MapPin className="w-5 h-5 text-primary" />
                        {property.address}
                      </CardTitle>
                      <CardDescription className="text-muted-foreground">{property.type}</CardDescription>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(property.status)}`}>
                      {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Home className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Units</p>
                        <p className="text-lg font-semibold text-foreground">{property.units}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Residents</p>
                        <p className="text-lg font-semibold text-foreground">{property.residents}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-4 border-t border-border">
                    <DollarSign className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Property Value</p>
                      <p className="text-lg font-semibold text-foreground">${(property.value / 1000000).toFixed(1)}M</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No properties found matching your search.</p>
            </CardContent>
          </Card>
        )}
    </AdminLayout>
  )
}

function AddPropertyForm({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (property: Property) => void
}) {
  const [formData, setFormData] = useState({
    address: "",
    type: "",
    units: "",
    residents: "",
    value: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newProperty: Property = {
      id: Date.now().toString(),
      address: formData.address,
      type: formData.type,
      units: Number.parseInt(formData.units),
      residents: Number.parseInt(formData.residents),
      value: Number.parseInt(formData.value),
      status: "active",
    }
    onAdd(newProperty)
    onClose()
  }

  return (
    <Card className="bg-card border-border mb-6">
      <CardHeader>
        <CardTitle className="text-foreground">Add New Property</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="Property Type"
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="Number of Units"
              value={formData.units}
              onChange={(e) => setFormData({ ...formData, units: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="Number of Residents"
              value={formData.residents}
              onChange={(e) => setFormData({ ...formData, residents: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="number"
              placeholder="Property Value"
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Add Property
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
