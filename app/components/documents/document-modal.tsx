'use client'

import React from "react"

import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { createDocument, updateDocument, type CreateDocumentPayload } from '@/app/lib/api-services/documents'
import { getCategories } from '@/app/lib/api-services/categories'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { Upload } from 'lucide-react'

interface DocumentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
  editingDocument?: any
}

export function DocumentModal({ open, onOpenChange, onSuccess, editingDocument }: DocumentModalProps) {
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    title: editingDocument?.title || '',
    description: editingDocument?.description || '',
    category: editingDocument?.category?._id || '',
    type: editingDocument?.type || 'free',
    contentHtml: editingDocument?.contentHtml || '',
  })

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => getCategories({ limit: 100 }),
  })

  const createMutation = useMutation({
    mutationFn: (payload: CreateDocumentPayload) => createDocument(payload),
    onSuccess: () => {
      toast.success('Document created successfully')
      onOpenChange(false)
      setFormData({ title: '', description: '', category: '', type: 'free', contentHtml: '' })
      setThumbnail(null)
      onSuccess?.()
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create document')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (payload: Partial<CreateDocumentPayload>) =>
      updateDocument(editingDocument._id, payload),
    onSuccess: () => {
      toast.success('Document updated successfully')
      onOpenChange(false)
      onSuccess?.()
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update document')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const payload: CreateDocumentPayload = {
      title: formData.title,
      description: formData.description,
      category: formData.category,
      type: formData.type as 'paid' | 'free',
      contentHtml: formData.contentHtml,
    }

    if (editingDocument) {
      updateMutation.mutate(payload)
    } else {
      createMutation.mutate(payload)
    }
  }

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setThumbnail(e.target.files[0])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{editingDocument ? 'Edit Document' : 'Add Document'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Thumbnail Upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Thumbnail</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-purple-500 transition">
              <input
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
                className="hidden"
                id="thumbnail"
              />
              <label htmlFor="thumbnail" className="cursor-pointer flex flex-col items-center gap-2">
                <Upload className="h-8 w-8 text-purple-600" />
                <span className="text-sm text-gray-600">
                  {thumbnail ? thumbnail.name : 'Click to upload or drag and drop'}
                </span>
              </label>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1">Document Title</label>
            <Input
              placeholder="Enter document title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <Textarea
              placeholder="Enter document description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categoriesData?.data?.items?.map((cat) => (
                  <SelectItem key={cat._id} value={cat._id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Document Type */}
          <div>
            <label className="block text-sm font-medium mb-1">Document Type</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="free"
                  checked={formData.type === 'free'}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                />
                <span>Free</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  value="paid"
                  checked={formData.type === 'paid'}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                />
                <span>Paid</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700"
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              {createMutation.isPending || updateMutation.isPending ? 'Saving...' : 'Save Document'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
