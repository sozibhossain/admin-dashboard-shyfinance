import axiosInstance from '../api'

export interface AuthResponse {
  success: boolean
  message: string
  data: {
    accessToken: string
    refreshToken: string
    token: string
    user: {
      id: string
      fullName: string
      email: string
      role: 'admin' | 'user'
      profilePicture: string | null
      subscription: {
        status: string
        plan: string | null
      }
      createdAt: string
    }
  }
}

export interface LoginPayload {
  email: string
  password: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface VerifyOtpPayload {
  email: string
  otp: string
}

export interface ResetPasswordPayload {
  email: string
  token: string
  password: string
}

export interface ChangePasswordPayload {
  oldPassword: string
  newPassword: string
}

// Login
export const login = async (payload: LoginPayload) => {
  const response = await axiosInstance.post<AuthResponse>('/auth/login', payload)
  return response.data
}

// Forgot password
export const forgotPassword = async (payload: ForgotPasswordPayload) => {
  const response = await axiosInstance.post('/auth/forgot-password', payload)
  return response.data
}

// Verify OTP
export const verifyOtp = async (payload: VerifyOtpPayload) => {
  const response = await axiosInstance.post('/auth/verify-otp', payload)
  return response.data
}

// Reset password
export const resetPassword = async (payload: ResetPasswordPayload) => {
  const response = await axiosInstance.post('/auth/reset-password', payload)
  return response.data
}

// Change password
export const changePassword = async (payload: ChangePasswordPayload) => {
  const response = await axiosInstance.post('/auth/change-password', payload)
  return response.data
}

// Refresh token
export const refreshToken = async () => {
  const response = await axiosInstance.post('/auth/reset-refresh-token')
  return response.data
}
