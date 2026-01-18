'use client'

import { Sidebar } from './sidebar'
import { Bell, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface AdminLayoutProps {
  children: React.ReactNode
}

const AdminLayout = ({ children }: AdminLayoutProps) => {
  return (
    <div className="flex h-screen bg-[#F8FAFC]">
      {/* Sidebar - Ensure it has a fixed width of 64 (16rem/256px) */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-10 h-16 border-b bg-white/80 backdrop-blur-md px-8 flex items-center justify-between">
          <div className="flex items-center flex-1 gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search users, documents..."
                className="pl-10 h-10 bg-slate-50 border-none ring-offset-0 focus-visible:ring-1 focus-visible:ring-purple-500 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Notification */}
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-rose-500 border-2 border-white rounded-full"></span>
            </button>

            {/* Profile Section */}
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">Mr. Arshadul Mokaddis</p>
                <p className="text-xs font-medium text-slate-500">Admin User</p>
              </div>
              <Avatar className="h-9 w-9 border-2 border-purple-100">
                <AvatarImage src="/placeholder-user.jpg" alt="Admin" />
                <AvatarFallback className="bg-purple-600 text-white text-xs">AM</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-8">
            {children}
        </div>
      </main>
    </div>
  )
}

export default AdminLayout