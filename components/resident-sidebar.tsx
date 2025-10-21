"use client"

import { Home, CreditCard, Wrench, MessageSquare, FileText, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ResidentSidebarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  onLogout: () => void
}

export function ResidentSidebar({ sidebarOpen, setSidebarOpen, onLogout }: ResidentSidebarProps) {
  const residentMenuItems = [
    { title: "Dashboard", icon: Home, href: "#" },
    { title: "Payments", icon: CreditCard, href: "#" },
    { title: "Maintenance", icon: Wrench, href: "#" },
    { title: "Messages", icon: MessageSquare, href: "#" },
    { title: "Documents", icon: FileText, href: "#" },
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
            <Home className="w-6 h-6 text-white" />
          </div>
          {sidebarOpen && <span className="font-bold text-lg text-sidebar-foreground truncate">My Home</span>}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {residentMenuItems.map((item) => (
          <Button
            key={item.title}
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="ml-3 truncate">{item.title}</span>}
          </Button>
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
