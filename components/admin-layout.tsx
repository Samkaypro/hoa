"use client"

import { useState } from "react"
import { AdminSidebar } from "@/components/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

interface AdminLayoutProps {
  children: React.ReactNode
  onLogout: () => void
  onSwitchToResident: () => void
}

export function AdminLayout({ children, onLogout, onSwitchToResident }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen bg-background">
      <AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} onLogout={onLogout} onSwitchToResident={onSwitchToResident} />

      {/* Main Content */}
      <main className={`flex-1 overflow-auto transition-all duration-300 lg:${sidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <div className="p-8">
          {/* Mobile Menu Button */}
          <div className="lg:hidden mb-4">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="w-6 h-6" />
            </Button>
          </div>
          
          {children}
        </div>
      </main>
    </div>
  )
}
