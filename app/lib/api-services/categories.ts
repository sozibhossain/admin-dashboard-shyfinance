import axiosInstance from '../api'

export interface Category {
  _id: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface CategoriesResponse {
  success: boolean
  message: string
  data: {
    items: Category[]
    total: number
    page: number
    limit: number
  }
}

export interface CategoryResponse {
  success: boolean
  message: string
  data: Category
}

export interface GetCategoriesParams {
  page?: number
  limit?: number
  search?: string
}

// Get all categories with pagination
export const getCategories = async ({ page = 1, limit = 10, search }: GetCategoriesParams = {}) => {
  const response = await axiosInstance.get<CategoriesResponse>('/categories', {
    params: {
      page,
      limit,
      search,
    },
  })
  return response.data
}

// Create new category
export const createCategory = async (name: string) => {
  const response = await axiosInstance.post<CategoryResponse>('/categories', {
    name,
  })
  return response.data
}

// Update category
export const updateCategory = async (id: string, name: string) => {
  const response = await axiosInstance.patch<CategoryResponse>(`/categories/${id}`, {
    name,
  })
  return response.data
}

// Delete category
export const deleteCategory = async (id: string) => {
  const response = await axiosInstance.delete<CategoryResponse>(`/categories/${id}`)
  return response.data
}
