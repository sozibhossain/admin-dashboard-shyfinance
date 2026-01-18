'use client'

import React from "react"

import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { createPlan, updatePlan, type CreatePlanPayload } from '@/app/lib/api-services/plans'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { X } from 'lucide-react'

interface PlanModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
  editingPlan?: any
}

export function PlanModal({ open, onOpenChange, onSuccess, editingPlan }: PlanModalProps) {
  const [formData, setFormData] = useState({
    name: editingPlan?.name || '',
    price: editingPlan?.price || '',
    description: editingPlan?.description || '',
    benefits: editingPlan?.benefits?.map((b: any) => b.text || b) || [],
  })

  const [benefitInput, setBenefitInput] = useState('')

  const createMutation = useMutation({
    mutationFn: (payload: CreatePlanPayload) => createPlan(payload),
    onSuccess: () => {
      toast.success('Plan created successfully')
      onOpenChange(false)
      setFormData({ name: '', price: '', description: '', benefits: [] })
      onSuccess?.()
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to create plan')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (payload: Partial<CreatePlanPayload>) => updatePlan(editingPlan._id, payload),
    onSuccess: () => {
      toast.success('Plan updated successfully')
      onOpenChange(false)
      onSuccess?.()
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || 'Failed to update plan')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.price || !formData.description || formData.benefits.length === 0) {
      toast.error('Please fill all fields and add at least one benefit')
      return
    }

    const payload: CreatePlanPayload = {
      name: formData.name,
      price: Number(formData.price),
      description: formData.description,
      benefits: formData.benefits,
    }

    if (editingPlan) {
      updateMutation.mutate(payload)
    } else {
      createMutation.mutate(payload)
    }
  }

  const addBenefit = () => {
    if (benefitInput.trim()) {
      setFormData({
        ...formData,
        benefits: [...formData.benefits, benefitInput],
      })
      setBenefitInput('')
    }
  }

  const removeBenefit = (index: number) => {
    setFormData({
      ...formData,
      benefits: formData.benefits.filter((_, i) => i !== index),
    })
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{editingPlan ? 'Edit Plan' : 'Add New Plan'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Plan Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Plan Name</label>
            <Input
              placeholder="e.g., Basic, Premium, Enterprise"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium mb-1">Price ($/month)</label>
            <Input
              type="number"
              placeholder="9.99"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              step="0.01"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <Textarea
              placeholder="Enter plan description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          {/* Benefits */}
          <div>
            <label className="block text-sm font-medium mb-1">Benefits</label>
            <div className="flex gap-2 mb-2">
              <Input
                placeholder="Add a benefit"
                value={benefitInput}
                onChange={(e) => setBenefitInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    addBenefit()
                  }
                }}
              />
              <Button
                type="button"
                onClick={addBenefit}
                variant="outline"
                size="sm"
              >
                Add
              </Button>
            </div>

            {/* Benefits List */}
            <div className="space-y-2">
              {formData.benefits.map((benefit, index) => (
                <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                  <span className="text-sm text-gray-700">{benefit}</span>
                  <button
                    type="button"
                    onClick={() => removeBenefit(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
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
              {createMutation.isPending || updateMutation.isPending ? 'Saving...' : 'Save Plan'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
