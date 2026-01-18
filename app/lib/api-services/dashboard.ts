import axiosInstance from '../api'

export interface DashboardStats {
  totalUsers: number
  totalDocuments: number
  premiumUsers: number
  totalRevenue: number
}

export interface MonthlySummary {
  month: string
  users: number
  premiumUsers: number
  revenue: number
}

export interface RecentActivity {
  _id: string
  type: string
  message: string
  actor: string
  meta: {
    documentId?: string
  }
  createdAt: string
  updatedAt: string
}

export interface DashboardResponse {
  success: boolean
  message: string
  data: {
    cards: DashboardStats
    summary: MonthlySummary[]
    recentActivities: RecentActivity[]
  }
}

// Get dashboard stats
export const getDashboardStats = async () => {
  const response = await axiosInstance.get<DashboardResponse>('/admin/dashboard')
  return response.data
}
