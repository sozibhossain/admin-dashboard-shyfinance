import axiosInstance from '@/lib/api'

export interface PlanBenefit {
  _id: string
  text: string
}

export interface Plan {
  _id: string
  name: string
  price: number
  description: string
  benefits: PlanBenefit[]
  createdAt: string
  updatedAt: string
}

export interface PlansResponse {
  success: boolean
  message: string
  data: {
    items: Plan[]
    total: number
  }
}

export interface CreatePlanPayload {
  name: string
  price: number
  description: string
  benefits: string[]
}

export interface UpdatePlanPayload {
  name?: string
  price?: number
  description?: string
  benefits?: string[]
}

// Get all plans
export const getPlans = async () => {
  const response = await axiosInstance.get<PlansResponse>('/plans')
  return response.data
}

// Get plan by ID
export const getPlanById = async (id: string) => {
  const response = await axiosInstance.get(`/plans/${id}`)
  return response.data
}

// Create new plan
export const createPlan = async (payload: CreatePlanPayload) => {
  const response = await axiosInstance.post('/plans', payload)
  return response.data
}

// Update plan
export const updatePlan = async (id: string, payload: UpdatePlanPayload) => {
  const response = await axiosInstance.put(`/plans/${id}`, payload)
  return response.data
}

// Delete plan
export const deletePlan = async (id: string) => {
  const response = await axiosInstance.delete(`/plans/${id}`)
  return response.data
}
