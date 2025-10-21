"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Download, Send, DollarSign, Calendar, User, MapPin } from "lucide-react"
import Link from "next/link"

export default function PaymentDetailPage({ params }: { params: { id: string } }) {
  const [showReceipt, setShowReceipt] = useState(false)

  // Mock data - in a real app, this would come from a database
  const payment = {
    id: params.id,
    residentName: "John Smith",
    property: "123 Oak Street",
    unit: "101",
    amount: 1500,
    dueDate: "2024-10-01",
    paidDate: "2024-09-28",
    status: "paid" as const,
    description: "Monthly HOA Fee",
    paymentMethod: "Credit Card",
    transactionId: "TXN-2024-001234",
    notes: "Payment received via online portal",
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/payments">
          <Button variant="ghost" className="mb-6 text-primary hover:bg-primary/10">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Payments
          </Button>
        </Link>

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-primary" />${payment.amount.toLocaleString()}
            </h1>
            <p className="text-muted-foreground mt-2">{payment.description}</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowReceipt(!showReceipt)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            >
              <Download className="w-4 h-4" />
              Receipt
            </Button>
            <Button variant="outline" className="border-border text-foreground gap-2 bg-transparent">
              <Send className="w-4 h-4" />
              Send
            </Button>
          </div>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800">Paid</span>
        </div>

        {/* Payment Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Resident Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Name</p>
                  <p className="text-foreground font-medium">{payment.residentName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Property</p>
                  <p className="text-foreground font-medium">
                    {payment.property}, Unit {payment.unit}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Payment Dates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Due Date</p>
                  <p className="text-foreground font-medium">{new Date(payment.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Paid Date</p>
                  <p className="text-foreground font-medium">{new Date(payment.paidDate!).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Transaction Details */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Transaction Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Transaction ID</p>
                <p className="text-foreground font-mono">{payment.transactionId}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Method</p>
                <p className="text-foreground">{payment.paymentMethod}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground">{payment.notes}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
