import axios, { AxiosInstance, AxiosError } from 'axios'
import { getSession, signOut } from 'next-auth/react'

const baseURL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:5000/api'

const resolveAccessToken = async (): Promise<string | null> => {
  if (typeof window === 'undefined') return null
  const session = await getSession()
  const sessionToken =
    (session as any)?.accessToken ||
    (session as any)?.user?.accessToken ||
    null
  const localToken = localStorage.getItem('accessToken')
  return sessionToken || localToken
}

const axiosInstance: AxiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await resolveAccessToken()
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        await signOut({ callbackUrl: '/auth/login' })
      }
    }
    return Promise.reject(error)
  }
)

export default axiosInstance
