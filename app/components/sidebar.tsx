'use client'

import { SidebarNav } from './sidebar-nav'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export function Sidebar() {
  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    window.location.href = '/login'
  }

  return (
    <aside className="fixed left-0 top-0 w-56 border-r bg-white p-6 h-screen flex flex-col">
      {/* Logo */}
      <div className="mb-8 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 text-white font-bold">
          D
        </div>
        <span className="text-lg font-bold text-gray-900">DocHub</span>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <SidebarNav />
      </div>

      {/* Logout Button */}
      <Button
        onClick={handleLogout}
        variant="ghost"
        className="w-full justify-start gap-3 text-destructive hover:bg-destructive/10"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </Button>
    </aside>
  )
}
