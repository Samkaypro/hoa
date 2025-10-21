"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, CreditCard, Wrench, MessageSquare, BarChart3, Menu } from "lucide-react"
import Link from "next/link"
import { AdminSidebar } from "@/components/admin-sidebar"
import { ResidentSidebar } from "@/components/resident-sidebar"

export default function Dashboard() {
  const [userType, setUserType] = useState<"none" | "admin" | "resident">("none")
  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (userType === "none") {
    return <LoginPage onAdminLogin={() => setUserType("admin")} onResidentLogin={() => setUserType("resident")} />
  }

  if (userType === "resident") {
    return (
      <ResidentPortal onLogout={() => setUserType("none")} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
    )
  }

  // Admin Dashboard
  const modules = [
    {
      title: "Properties",
      description: "Manage property listings and details",
      icon: Building2,
      href: "/properties",
      color: "from-violet-500 to-violet-600",
    },
    {
      title: "Residents",
      description: "Manage resident information and profiles",
      icon: Users,
      href: "/residents",
      color: "from-violet-600 to-violet-700",
    },
    {
      title: "Payments",
      description: "Track payments and billing",
      icon: CreditCard,
      href: "/payments",
      color: "from-violet-500 to-violet-600",
    },
    {
      title: "Maintenance",
      description: "Track maintenance requests and work orders",
      icon: Wrench,
      href: "/maintenance",
      color: "from-violet-600 to-violet-700",
    },
    {
      title: "Communication",
      description: "Send announcements and messages",
      icon: MessageSquare,
      href: "/communication",
      color: "from-violet-500 to-violet-600",
    },
    {
      title: "Reports",
      description: "View analytics and reports",
      icon: BarChart3,
      href: "/reports",
      color: "from-violet-600 to-violet-700",
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} onLogout={() => setUserType("none")} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back to your HOA management platform</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              <Menu className="w-6 h-6" />
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Properties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">248</div>
                <p className="text-xs text-muted-foreground mt-1">+12 this month</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Active Residents</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">1,247</div>
                <p className="text-xs text-muted-foreground mt-1">+45 this month</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">$45,230</div>
                <p className="text-xs text-muted-foreground mt-1">23 overdue</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Open Maintenance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">34</div>
                <p className="text-xs text-muted-foreground mt-1">8 urgent</p>
              </CardContent>
            </Card>
          </div>

          {/* Module Grid */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => {
                const Icon = module.icon
                return (
                  <Link key={module.href} href={module.href}>
                    <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer h-full">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-foreground">{module.title}</CardTitle>
                            <CardDescription className="text-muted-foreground">{module.description}</CardDescription>
                          </div>
                          <div className={`p-3 bg-gradient-to-br ${module.color} rounded-lg`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                          Access Module
                        </Button>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function LoginPage({ onAdminLogin, onResidentLogin }: { onAdminLogin: () => void; onResidentLogin: () => void }) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loginType, setLoginType] = useState<"admin" | "resident" | null>(null)

  const adminPassword = "admin123"
  const residentPassword = "resident123"

  const handleLogin = () => {
    if (loginType === "admin") {
      if (password === adminPassword) {
        onAdminLogin()
      } else {
        alert("Invalid admin password")
      }
    } else if (loginType === "resident") {
      if (password === residentPassword) {
        onResidentLogin()
      } else {
        alert("Invalid resident password")
      }
    }
  }

  if (!loginType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 to-violet-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-card border-border">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl text-foreground">HOA Management</CardTitle>
            <CardDescription className="text-muted-foreground">Select your login type</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={() => setLoginType("admin")}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-medium"
            >
              Admin Login
            </Button>
            <Button
              onClick={() => setLoginType("resident")}
              variant="outline"
              className="w-full border-violet-300 text-foreground hover:bg-violet-50"
            >
              Resident Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-violet-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl text-foreground">
            {loginType === "admin" ? "Admin Login" : "Resident Login"}
          </CardTitle>
          <CardDescription className="text-muted-foreground">Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={loginType === "admin" ? "admin@hoa.com" : "resident@hoa.com"}
              className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-input rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <p className="text-xs text-muted-foreground mt-2">
              Demo Password:{" "}
              <span className="font-mono font-semibold text-foreground">
                {loginType === "admin" ? adminPassword : residentPassword}
              </span>
            </p>
          </div>
          <Button
            onClick={handleLogin}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
          >
            Sign In
          </Button>
          <Button onClick={() => setLoginType(null)} variant="outline" className="w-full">
            Back
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

function ResidentPortal({
  onLogout,
  sidebarOpen,
  setSidebarOpen,
}: { onLogout: () => void; sidebarOpen: boolean; setSidebarOpen: (open: boolean) => void }) {
  return (
    <div className="flex h-screen bg-background">
      <ResidentSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} onLogout={onLogout} />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground">My Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome to your resident portal</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              <Menu className="w-6 h-6" />
            </Button>
          </div>

          {/* Resident Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">My Unit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">Unit 245</div>
                <p className="text-xs text-muted-foreground mt-1">Building A</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Account Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">$0.00</div>
                <p className="text-xs text-muted-foreground mt-1">All paid up</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">Open Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">2</div>
                <p className="text-xs text-muted-foreground mt-1">1 maintenance, 1 inquiry</p>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-violet-600" />
                    Pay Fees
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white">Make Payment</Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-violet-600" />
                    Maintenance
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white">Submit Request</Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-violet-600" />
                    Messages
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white">View Messages</Button>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary hover:shadow-lg transition-all cursor-pointer">
                <CardHeader>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-violet-600" />
                    Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-violet-600 hover:bg-violet-700 text-white">View Docs</Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Recent Activity</h2>
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-4 pb-4 border-b border-border">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-foreground">Monthly HOA Fee Paid</p>
                      <p className="text-sm text-muted-foreground">October 15, 2024</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 pb-4 border-b border-border">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-foreground">Maintenance Request Completed</p>
                      <p className="text-sm text-muted-foreground">October 10, 2024 - Plumbing repair</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-2 h-2 bg-violet-600 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-foreground">New Community Announcement</p>
                      <p className="text-sm text-muted-foreground">October 8, 2024</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
