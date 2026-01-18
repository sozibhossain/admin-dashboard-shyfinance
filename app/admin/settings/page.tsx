'use client'

import { Card } from '@/components/ui/card'
import { Settings } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-600">Manage system settings</p>
      </div>

      <Card className="p-12">
        <div className="text-center">
          <Settings className="h-12 w-12 text-purple-600 mx-auto mb-4 opacity-50" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Coming Soon</h3>
          <p className="text-gray-600">Settings features will be available soon</p>
        </div>
      </Card>
    </div>
  )
}
