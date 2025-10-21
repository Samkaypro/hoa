"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Search, DollarSign, TrendingUp, AlertCircle, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import { AdminLayout } from "@/components/admin-layout"
import { useUser } from "@/contexts/user-context"

interface Payment {
  id: string
  residentName: string
  property: string
  unit: string
  amount: number
  dueDate: string
  paidDate?: string
  status: "paid" | "pending" | "overdue"
  description: string
}

export default function PaymentsPage() {
  const { logout } = useUser()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [showAddForm, setShowAddForm] = useState(false)

  const [payments, setPayments] = useState<Payment[]>([
    {
      id: "1",
      residentName: "John Smith",
      property: "123 Oak Street",
      unit: "101",
      amount: 1500,
      dueDate: "2024-10-01",
      paidDate: "2024-09-28",
      status: "paid",
      description: "Monthly HOA Fee",
    },
    {
      id: "2",
      residentName: "Sarah Johnson",
      property: "123 Oak Street",
      unit: "205",
      amount: 1500,
      dueDate: "2024-10-01",
      status: "pending",
      description: "Monthly HOA Fee",
    },
    {
      id: "3",
      residentName: "Robert Williams",
      property: "456 Maple Avenue",
      unit: "12",
      amount: 1200,
      dueDate: "2024-09-15",
      status: "overdue",
      description: "Monthly HOA Fee",
    },
    {
      id: "4",
      residentName: "Emily Davis",
      property: "789 Pine Road",
      unit: "8",
      amount: 1800,
      dueDate: "2024-10-05",
      status: "pending",
      description: "Monthly HOA Fee + Parking",
    },
    {
      id: "5",
      residentName: "Michael Brown",
      property: "123 Oak Street",
      unit: "310",
      amount: 500,
      dueDate: "2024-09-20",
      paidDate: "2024-09-20",
      status: "paid",
      description: "Late Fee",
    },
  ])

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch =
      payment.residentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.property.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || payment.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const stats = {
    totalCollected: payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0),
    totalPending: payments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0),
    totalOverdue: payments.filter((p) => p.status === "overdue").reduce((sum, p) => sum + p.amount, 0),
    collectionRate: Math.round((payments.filter((p) => p.status === "paid").length / payments.length) * 100),
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-blue-100 text-blue-800"
      case "overdue":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      case "overdue":
        return <AlertCircle className="w-4 h-4" />
      default:
        return null
    }
  }

  return (
    <AdminLayout onLogout={logout}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Payments & Billing</h1>
          <p className="text-muted-foreground mt-2">Track and manage resident payments</p>
        </div>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
        >
          <Plus className="w-4 h-4" />
          Record Payment
        </Button>
      </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-primary" />
                Total Collected
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">${stats.totalCollected.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">{stats.collectionRate}% collection rate</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">${stats.totalPending.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {payments.filter((p) => p.status === "pending").length} payments
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                Overdue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">${stats.totalOverdue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {payments.filter((p) => p.status === "overdue").length} payments
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Collection Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stats.collectionRate}%</div>
              <p className="text-xs text-muted-foreground mt-1">of total payments</p>
            </CardContent>
          </Card>
        </div>

        {/* Add Payment Form */}
        {showAddForm && (
          <AddPaymentForm
            onClose={() => setShowAddForm(false)}
            onAdd={(payment) => setPayments([...payments, payment])}
          />
        )}

        {/* Search and Filter */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search payments..."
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
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>

        {/* Payments Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Payment Records</CardTitle>
            <CardDescription className="text-muted-foreground">
              {filteredPayments.length} payment{filteredPayments.length !== 1 ? "s" : ""} found
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Resident</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Property</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Due Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-medium text-foreground">{payment.residentName}</p>
                        <p className="text-sm text-muted-foreground">{payment.description}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-foreground">
                          {payment.property} #{payment.unit}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-foreground">${payment.amount.toLocaleString()}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-foreground">{new Date(payment.dueDate).toLocaleDateString()}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(payment.status)}
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}
                          >
                            {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <Link href={`/payments/${payment.id}`}>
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

            {filteredPayments.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">No payments found matching your search.</p>
              </div>
            )}
          </CardContent>
        </Card>
    </AdminLayout>
  )
}

function AddPaymentForm({
  onClose,
  onAdd,
}: {
  onClose: () => void
  onAdd: (payment: Payment) => void
}) {
  const [formData, setFormData] = useState({
    residentName: "",
    property: "",
    unit: "",
    amount: "",
    dueDate: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newPayment: Payment = {
      id: Date.now().toString(),
      residentName: formData.residentName,
      property: formData.property,
      unit: formData.unit,
      amount: Number.parseFloat(formData.amount),
      dueDate: formData.dueDate,
      status: "pending",
      description: formData.description,
    }
    onAdd(newPayment)
    onClose()
  }

  return (
    <Card className="bg-card border-border mb-6">
      <CardHeader>
        <CardTitle className="text-foreground">Record Payment</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Resident Name"
              value={formData.residentName}
              onChange={(e) => setFormData({ ...formData, residentName: e.target.value })}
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
              type="number"
              placeholder="Amount"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="date"
              placeholder="Due Date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Record Payment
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
