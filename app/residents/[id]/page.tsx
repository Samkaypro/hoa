"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Edit2, Trash2, Mail, Phone, MapPin, Calendar, AlertCircle, FileText } from "lucide-react"
import Link from "next/link"

export default function ResidentDetailPage({ params }: { params: { id: string } }) {
  const [isEditing, setIsEditing] = useState(false)

  // Mock data - in a real app, this would come from a database
  const resident = {
    id: params.id,
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    property: "123 Oak Street",
    unit: "101",
    moveInDate: "2022-03-15",
    status: "active" as const,
    emergencyContact: "Jane Smith",
    emergencyPhone: "(555) 123-4568",
    leaseEndDate: "2025-03-14",
    paymentStatus: "current",
    violations: [
      { id: 1, date: "2024-01-15", description: "Noise complaint", resolved: true },
      { id: 2, date: "2024-02-20", description: "Parking violation", resolved: false },
    ],
    documents: [
      { id: 1, name: "Lease Agreement", date: "2022-03-15" },
      { id: 2, name: "Move-In Inspection", date: "2022-03-16" },
    ],
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/residents">
          <Button variant="ghost" className="mb-6 text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Residents
          </Button>
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground">{resident.name}</h1>
            <p className="text-muted-foreground mt-2">
              {resident.property} • Unit {resident.unit}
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
              Remove
            </Button>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800">Active</span>
        </div>

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-foreground">{resident.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <p className="text-foreground">{resident.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Address</p>
                  <p className="text-foreground">
                    {resident.property}, Unit {resident.unit}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Lease Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground">Move-In Date</p>
                <p className="text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  {new Date(resident.moveInDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Lease End Date</p>
                <p className="text-foreground">{new Date(resident.leaseEndDate).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Payment Status</p>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                  Current
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Contact */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Emergency Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="text-foreground font-medium">{resident.emergencyContact}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="text-foreground">{resident.emergencyPhone}</p>
            </div>
          </CardContent>
        </Card>

        {/* Violations */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              Violations & Incidents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {resident.violations.map((violation) => (
                <div key={violation.id} className="p-3 bg-background rounded-lg border border-border">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{violation.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(violation.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-medium rounded ${
                        violation.resolved ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}
                    >
                      {violation.resolved ? "Resolved" : "Pending"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Documents */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {resident.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{new Date(doc.date).toLocaleDateString()}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
