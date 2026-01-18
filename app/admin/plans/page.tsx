'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PlansList } from '@/app/components/plans/plans-list'
import { Toaster } from 'sonner'
import { useMemo } from 'react'

export default function PlansPage() {
  const queryClient = useMemo(() => new QueryClient(), [])

  return (
    <QueryClientProvider client={queryClient}>
      <div className="space-y-6">
        <PlansList />
      </div>
      <Toaster position="top-right" />
    </QueryClientProvider>
  )
}
