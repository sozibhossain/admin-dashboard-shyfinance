'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  LayoutDashboard,
  Users,
  FileText,
  Crown,
  Settings,
  List,
} from 'lucide-react'

const navItems = [
  {
    href: '/admin/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/admin/users',
    label: 'Total Users',
    icon: Users,
  },
  {
    href: '/admin/documents',
    label: 'Upload Document',
    icon: FileText,
  },
  {
    href: '/admin/categories',
    label: 'Categories',
    icon: List,
  },
  {
    href: '/admin/plans',
    label: 'Manage Plans',
    icon: Crown,
  },
  {
    href: '/admin/settings',
    label: 'Settings',
    icon: Settings,
  },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav className="space-y-2">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href || pathname.startsWith(item.href)

        return (
          <Link key={item.href} href={item.href}>
            <Button
              variant="ghost"
              className={cn(
                'w-full justify-start gap-3 px-4 py-2 text-left text-sm font-medium',
                isActive && 'bg-purple-100 text-purple-700 hover:bg-purple-100'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Button>
          </Link>
        )
      })}
    </nav>
  )
}
