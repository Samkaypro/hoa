"use client"

import { Building2, Users, CreditCard, Wrench, MessageSquare, BarChart3, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"

interface AdminSidebarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  onLogout: () => void
}

export function AdminSidebar({ sidebarOpen, setSidebarOpen, onLogout }: AdminSidebarProps) {
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  const modules = [
    { title: "Properties", icon: Building2, href: "/properties" },
    { title: "Residents", icon: Users, href: "/residents" },
    { title: "Payments", icon: CreditCard, href: "/payments" },
    { title: "Maintenance", icon: Wrench, href: "/maintenance" },
    { title: "Communication", icon: MessageSquare, href: "/communication" },
    { title: "Reports", icon: BarChart3, href: "/reports" },
  ]

  return (
    <aside
      className={`${
        sidebarOpen ? "w-64" : "w-20"
      } bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col fixed h-screen left-0 top-0 z-40`}
    >
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && <span className="font-bold text-lg text-sidebar-foreground truncate">HOA Pro</span>}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {modules.map((module) => (
          <Link key={module.href} href={module.href}>
            <Button
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <module.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="ml-3 truncate">{module.title}</span>}
            </Button>
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground"
          onClick={onLogout}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {sidebarOpen && <span className="ml-3">Logout</span>}
        </Button>
      </div>
    </aside>
  )
}
