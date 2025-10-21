"use client"

import { Home, CreditCard, Wrench, MessageSquare, FileText, LogOut, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ResidentSidebarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  onLogout: () => void
  onSwitchToAdmin: () => void
}

export function ResidentSidebar({ sidebarOpen, setSidebarOpen, onLogout, onSwitchToAdmin }: ResidentSidebarProps) {
  const residentMenuItems = [
    { title: "Dashboard", icon: Home, href: "#" },
    { title: "Payments", icon: CreditCard, href: "#" },
    { title: "Maintenance", icon: Wrench, href: "#" },
    { title: "Messages", icon: MessageSquare, href: "#" },
    { title: "Documents", icon: FileText, href: "#" },
  ]

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col h-screen shrink-0 hidden lg:flex`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center shrink-0">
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
              <item.icon className="w-5 h-5 shrink-0" />
              {sidebarOpen && <span className="ml-3 truncate">{item.title}</span>}
            </Button>
          ))}
        </nav>

        {/* Switch User & Logout */}
        <div className="p-4 border-t border-sidebar-border space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={() => {
              console.log("Switch to admin clicked")
              onSwitchToAdmin()
            }}
          >
            <Building2 className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="ml-3">Switch to Admin</span>}
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground"
            onClick={() => {
              console.log("Resident logout button clicked")
              onLogout()
            }}
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="ml-3">Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
            {/* Logo */}
            <div className="p-6 border-b border-sidebar-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-600 rounded-lg flex items-center justify-center shrink-0">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-lg text-sidebar-foreground">My Home</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {residentMenuItems.map((item) => (
                <Button
                  key={item.title}
                  variant="ghost"
                  className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  <span className="ml-3 truncate">{item.title}</span>
                </Button>
              ))}
            </nav>

            {/* Switch User & Logout */}
            <div className="p-4 border-t border-sidebar-border space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                onClick={() => {
                  console.log("Switch to admin clicked (mobile)")
                  setSidebarOpen(false)
                  onSwitchToAdmin()
                }}
              >
                <Building2 className="w-5 h-5 shrink-0" />
                <span className="ml-3">Switch to Admin</span>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => {
                  console.log("Resident mobile logout button clicked")
                  onLogout()
                }}
              >
                <LogOut className="w-5 h-5 shrink-0" />
                <span className="ml-3">Logout</span>
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
