'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { DocumentsList } from '@/app/components/documents/documents-list'
import { Toaster } from 'sonner'
import { useMemo } from 'react'

export default function DocumentsPage() {
  const queryClient = useMemo(() => new QueryClient(), [])

  return (
    <QueryClientProvider client={queryClient}>
      <div className="space-y-6">
        <DocumentsList />
      </div>
      <Toaster position="top-right" />
    </QueryClientProvider>
  )
}
