import type { NextAuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { login } from './api-services/auth'
import axios, { AxiosError } from 'axios'

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Invalid credentials')
        }

        try {
          const response = await login({
            email: credentials.email,
            password: credentials.password,
          })

          console.log("response", response)

          if (response.success && response.data.user) {
            return {
              id: response.data.user.id,
              email: response.data.user.email,
              name: response.data.user.fullName,
              role: response.data.user.role,
              accessToken: response.data.accessToken,
              refreshToken: response.data.refreshToken,
            }
          }

          throw new Error(response.message || 'Login failed')
        } catch (error) {
          if (axios.isAxiosError(error)) {
            const backendMessage =
              (error.response?.data as any)?.message ||
              (error.response?.data as any)?.error
            const message =
              backendMessage ||
              (error.response?.status === 401
                ? 'Invalid email or password'
                : 'Authentication failed')
            throw new Error(message)
          }
          throw new Error(error instanceof Error ? error.message : 'Authentication failed')
        }
      },
    }),
  ],
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = (user as any).accessToken;
        token.refreshToken = (user as any).refreshToken;
        token.role = (user as any).role;
        token._id = (user as any).id;
        token.user = {
          id: (user as any).id,
          email: (user as any).email,
          name: (user as any).name,
        }
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token._id as string;
        (session.user as any).role = token.role as string | undefined;
        (session as any).accessToken = token.accessToken as string | undefined;
        (session as any).refreshToken = token.refreshToken as string | undefined;
        (session as any)._id = token._id as string | undefined;
        (session as any).user = token.user;
      }
      return session
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  jwt: {
    maxAge: 24 * 60 * 60, // 24 hours
  },
  secret: process.env.NEXTAUTH_SECRET,
}
