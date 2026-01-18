import axiosInstance from '../api'

export interface Subscription {
  status: string
  plan: string | null
  stripeCustomerId: string | null
  stripeSubscriptionId: string | null
  currentPeriodEnd: string | null
}

export interface User {
  _id: string
  fullName: string
  email: string
  role: string
  favorites: string[]
  daysActive: number
  documentsRead: number
  profilePicture: {
    url: string
    publicId: string
  } | null
  subscription: Subscription
  createdAt: string
  updatedAt: string
}

export interface UsersResponse {
  success: boolean
  message: string
  data: {
    items: User[]
    total: number
    page: number
    limit: number
  }
}

export interface GetUsersParams {
  page?: number
  limit?: number
  search?: string
  sort?: string
}

// Get all users with pagination and search
export const getUsers = async (params: GetUsersParams = {}) => {
  const { page = 1, limit = 10, search = '', sort = '-createdAt' } = params
  const response = await axiosInstance.get<UsersResponse>('/admin/users', {
    params: {
      page,
      limit,
      search,
      sort,
    },
  })
  return response.data
}
