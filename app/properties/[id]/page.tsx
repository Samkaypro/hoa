"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Edit2, Trash2, MapPin, Home, Users, DollarSign, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const [isEditing, setIsEditing] = useState(false)

  // Mock data - in a real app, this would come from a database
  const property = {
    id: params.id,
    address: "123 Oak Street",
    type: "Apartment Complex",
    units: 24,
    residents: 22,
    value: 2400000,
    status: "active" as const,
    description: "Modern apartment complex with amenities",
    yearBuilt: 2015,
    squareFeet: 45000,
    amenities: ["Pool", "Gym", "Parking", "Security"],
    maintenanceIssues: [
      { id: 1, title: "Roof inspection needed", priority: "high" },
      { id: 2, title: "Parking lot resurfacing", priority: "medium" },
    ],
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/properties">
          <Button variant="ghost" className="mb-6 text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Properties
          </Button>
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <MapPin className="w-8 h-8 text-primary" />
              {property.address}
            </h1>
            <p className="text-muted-foreground mt-2">{property.type}</p>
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

        {/* Status Badge */}
        <div className="mb-6">
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800">Active</span>
        </div>

        {/* Main Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Home className="w-4 h-4 text-primary" />
                Total Units
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{property.units}</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Residents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{property.residents}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {Math.round((property.residents / property.units) * 100)}% occupied
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-primary" />
                Property Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">${(property.value / 1000000).toFixed(1)}M</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Year Built</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-foreground">{property.yearBuilt}</p>
            </CardContent>
          </Card>
        </div>

        {/* Details Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Property Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Property Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Description</p>
                  <p className="text-foreground">{property.description}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Square Feet</p>
                  <p className="text-foreground">{property.squareFeet.toLocaleString()} sq ft</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Maintenance Issues */}
          <div>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  Maintenance Issues
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {property.maintenanceIssues.map((issue) => (
                  <div key={issue.id} className="p-3 bg-background rounded-lg border border-border">
                    <p className="text-sm font-medium text-foreground">{issue.title}</p>
                    <span
                      className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded ${
                        issue.priority === "high" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {issue.priority.charAt(0).toUpperCase() + issue.priority.slice(1)} Priority
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
