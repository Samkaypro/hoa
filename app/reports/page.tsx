"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, TrendingUp, DollarSign, Users, Home, AlertCircle } from "lucide-react"
import { AdminLayout } from "@/components/admin-layout"
import { useUser } from "@/contexts/user-context"

export default function ReportsPage() {
  const { logout } = useUser()
  const [dateRange, setDateRange] = useState("month")

  const reportData = {
    financialSummary: {
      totalCollected: 372450,
      totalPending: 45230,
      totalOverdue: 12890,
      collectionRate: 89,
      trend: 5,
    },
    residentMetrics: {
      totalResidents: 1247,
      activeLeases: 1189,
      pendingApplications: 32,
      moveOuts: 26,
      trend: 3,
    },
    propertyMetrics: {
      totalProperties: 248,
      occupancyRate: 95,
      maintenanceRequests: 34,
      urgentIssues: 8,
      trend: -2,
    },
    maintenanceMetrics: {
      openRequests: 12,
      inProgress: 8,
      completedThisMonth: 45,
      avgResolutionTime: 3.2,
    },
  }

  const monthlyData = [
    { month: "Aug", collected: 320000, pending: 45000, overdue: 15000 },
    { month: "Sep", collected: 345000, pending: 42000, overdue: 13000 },
    { month: "Oct", collected: 372450, pending: 45230, overdue: 12890 },
  ]

  const propertyPerformance = [
    { name: "123 Oak Street", occupancy: 96, revenue: 85000, maintenance: 3 },
    { name: "456 Maple Avenue", occupancy: 94, revenue: 72000, maintenance: 5 },
    { name: "789 Pine Road", occupancy: 97, revenue: 95000, maintenance: 2 },
    { name: "321 Elm Street", occupancy: 92, revenue: 68000, maintenance: 4 },
  ]

  return (
    <AdminLayout onLogout={logout}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-2">View comprehensive HOA performance metrics</p>
        </div>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>
      </div>

        {/* Financial Summary */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Financial Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary" />
                    Total Collected
                  </span>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  ${(reportData.financialSummary.totalCollected / 1000).toFixed(0)}K
                </div>
                <p className="text-xs text-green-600 mt-1">+{reportData.financialSummary.trend}% from last month</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-500" />
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  ${(reportData.financialSummary.totalPending / 1000).toFixed(0)}K
                </div>
                <p className="text-xs text-muted-foreground mt-1">awaiting payment</p>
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
                <div className="text-3xl font-bold text-foreground">
                  ${(reportData.financialSummary.totalOverdue / 1000).toFixed(0)}K
                </div>
                <p className="text-xs text-red-600 mt-1">requires action</p>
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
                <div className="text-3xl font-bold text-foreground">{reportData.financialSummary.collectionRate}%</div>
                <p className="text-xs text-muted-foreground mt-1">of total billings</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Resident & Property Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Resident Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Total Residents</p>
                <p className="text-2xl font-bold text-foreground">{reportData.residentMetrics.totalResidents}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Leases</p>
                <p className="text-2xl font-bold text-foreground">{reportData.residentMetrics.activeLeases}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending Applications</p>
                <p className="text-2xl font-bold text-foreground">{reportData.residentMetrics.pendingApplications}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Move-Outs This Month</p>
                <p className="text-2xl font-bold text-foreground">{reportData.residentMetrics.moveOuts}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Home className="w-5 h-5 text-primary" />
                Property Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Total Properties</p>
                <p className="text-2xl font-bold text-foreground">{reportData.propertyMetrics.totalProperties}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Occupancy Rate</p>
                <p className="text-2xl font-bold text-foreground">{reportData.propertyMetrics.occupancyRate}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Maintenance Requests</p>
                <p className="text-2xl font-bold text-foreground">{reportData.propertyMetrics.maintenanceRequests}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Urgent Issues</p>
                <p className="text-2xl font-bold text-red-600">{reportData.propertyMetrics.urgentIssues}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-primary" />
                Maintenance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Open Requests</p>
                <p className="text-2xl font-bold text-foreground">{reportData.maintenanceMetrics.openRequests}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold text-foreground">{reportData.maintenanceMetrics.inProgress}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Completed This Month</p>
                <p className="text-2xl font-bold text-foreground">{reportData.maintenanceMetrics.completedThisMonth}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Avg Resolution Time</p>
                <p className="text-2xl font-bold text-foreground">
                  {reportData.maintenanceMetrics.avgResolutionTime} days
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Trend */}
        <Card className="bg-card border-border mb-8">
          <CardHeader>
            <CardTitle className="text-foreground">Monthly Financial Trend</CardTitle>
            <CardDescription className="text-muted-foreground">
              Payment collection over the last 3 months
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{data.month}</span>
                    <span className="text-sm text-muted-foreground">
                      ${(data.collected / 1000).toFixed(0)}K collected
                    </span>
                  </div>
                  <div className="flex gap-1 h-8">
                    <div
                      className="bg-green-500 rounded-l"
                      style={{ width: `${(data.collected / 400000) * 100}%` }}
                      title={`Collected: $${(data.collected / 1000).toFixed(0)}K`}
                    />
                    <div
                      className="bg-yellow-500"
                      style={{ width: `${(data.pending / 400000) * 100}%` }}
                      title={`Pending: $${(data.pending / 1000).toFixed(0)}K`}
                    />
                    <div
                      className="bg-red-500 rounded-r"
                      style={{ width: `${(data.overdue / 400000) * 100}%` }}
                      title={`Overdue: $${(data.overdue / 1000).toFixed(0)}K`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-6 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded" />
                <span className="text-xs text-muted-foreground">Collected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded" />
                <span className="text-xs text-muted-foreground">Pending</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded" />
                <span className="text-xs text-muted-foreground">Overdue</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Property Performance */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Property Performance</CardTitle>
            <CardDescription className="text-muted-foreground">Performance metrics by property</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Property</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Occupancy</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Monthly Revenue</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Maintenance</th>
                  </tr>
                </thead>
                <tbody>
                  {propertyPerformance.map((property, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4">
                        <p className="font-medium text-foreground">{property.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary" style={{ width: `${property.occupancy}%` }} />
                          </div>
                          <span className="text-sm text-foreground">{property.occupancy}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-foreground">${(property.revenue / 1000).toFixed(0)}K</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {property.maintenance} open
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
    </AdminLayout>
  )
}
