'use client'

import AdminLayout from '@/app/components/admin-layout'
import { CategoriesList } from '@/app/components/categories/categories-list'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { useMemo } from 'react'

export default function CategoriesPage() {
  const queryClient = useMemo(() => new QueryClient(), [])

  return (
    <QueryClientProvider client={queryClient}>
      <AdminLayout>
        <CategoriesList />
      </AdminLayout>
      <Toaster position="top-right" />
    </QueryClientProvider>
  )
}
