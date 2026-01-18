# DocHub Admin Dashboard - API Setup Guide

## Overview

This is a fully functional admin dashboard built with Next.js 16, NextAuth, TanStack Query, Axios, and Recharts. It integrates with your backend API and provides complete admin functionality.

## Features Implemented

### Authentication
- NextAuth.js with Credentials provider
- JWT-based token management
- Axios interceptor for automatic token attachment
- Protected routes with middleware
- Login/logout functionality

### API Integration
All API calls are centralized in `/app/lib/api-services/`:

#### Authentication Services (`auth.ts`)
- Login
- Forgot password
- Verify reset code
- Reset password
- Change password
- Refresh token

#### Dashboard Services (`dashboard.ts`)
- Get dashboard statistics (users, documents, premium users, revenue)
- Fetch monthly summary data
- Get recent activities

#### Users Services (`users.ts`)
- Get all users with pagination
- Search and filter users
- User profile information

#### Categories Services (`categories.ts`)
- Get all categories with pagination
- Create new category
- Update category
- Delete category

#### Documents Services (`documents.ts`)
- Get all documents with pagination
- Filter by category
- Create new document

### Admin Dashboard Pages

1. **Dashboard** (`/admin/dashboard`)
   - Overview cards (Total Users, Documents, Premium Users, Revenue)
   - Monthly summary bar chart
   - Recent activities list
   - Quick action buttons

2. **Users Management** (`/admin/users`)
   - User list with pagination
   - Search functionality
   - User details (email, join date, subscription plan)
   - Status badge (Free/Paid)

3. **Categories Management** (`/admin/categories`)
   - Add new category (modal)
   - Edit category (modal)
   - Delete category (confirmation dialog)
   - Search and pagination
   - Loading skeletons

4. **Documents** (`/admin/documents`) - Coming Soon
5. **Plans** (`/admin/plans`) - Coming Soon
6. **Settings** (`/admin/settings`) - Coming Soon

## Environment Setup

### Required Environment Variables

Create a `.env.local` file in the project root:

```
# API Configuration
NEXT_PUBLIC_BASE_URL=http://localhost:5000/api

# NextAuth Configuration
NEXTAUTH_SECRET=your-secure-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

**Important:** 
- Replace `NEXTAUTH_SECRET` with a secure random string in production
- Ensure `NEXT_PUBLIC_BASE_URL` points to your backend API
- `NEXTAUTH_URL` should match your deployment URL

## Installation & Running

### 1. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 2. Set Environment Variables
```bash
# Copy the example file
cp .env.local.example .env.local

# Edit with your actual values
nano .env.local
```

### 3. Run Development Server
```bash
npm run dev
# or
pnpm dev
```

Visit: `http://localhost:3000/admin/dashboard`

## API Endpoints Reference

All endpoints are configured with the base URL from `NEXT_PUBLIC_BASE_URL`.

### Authentication
- `POST /auth/login` - Login with email and password
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/verifyResetCode` - Verify reset code
- `POST /auth/resetPassword` - Reset password with new password
- `POST /auth/change-password` - Change existing password
- `POST /auth/reset-refresh-token` - Refresh access token

### Dashboard
- `GET /admin/dashboard` - Get dashboard statistics and activities

### Users
- `GET /admin/users?page=1&limit=10&search=&sort=-createdAt` - Get users list

### Categories
- `GET /categories` - Get all categories
- `POST /categories` - Create new category
- `PATCH /categories/{id}` - Update category
- `DELETE /categories/{id}` - Delete category

### Documents
- `GET /documents` - Get all documents
- `POST /documents` - Create new document

## Component Structure

```
/app/
  /components/
    /categories/          # Category-related components
      category-modal.tsx
      categories-list.tsx
      delete-category-dialog.tsx
    admin-layout.tsx      # Main admin layout wrapper
    sidebar.tsx           # Sidebar navigation
    sidebar-nav.tsx       # Navigation items
  /lib/
    /api-services/        # API service functions
      auth.ts
      categories.ts
      dashboard.ts
      documents.ts
      users.ts
    api.ts                # Axios instance & interceptor
    auth.ts               # NextAuth configuration
  /admin/
    layout.tsx            # Admin layout
    /dashboard/
    /users/
    /categories/
    /documents/
    /plans/
    /settings/
  /api/auth/[...nextauth]/route.ts  # NextAuth handler
  middleware.ts           # Route protection middleware
```

## Key Technologies

- **Next.js 16** - React framework with App Router
- **NextAuth.js** - Authentication & authorization
- **TanStack React Query** - Server state management
- **Axios** - HTTP client with interceptors
- **Recharts** - Chart library for visualization
- **Shadcn UI** - Accessible component library
- **Tailwind CSS v4** - Styling
- **TypeScript** - Type safety

## Design System

### Color Scheme
- **Primary**: Purple (#a855f7)
- **Secondary**: Blue, Green, Amber, Orange
- **Neutrals**: Gray scale
- **Accent**: Red for deletions

### Typography
- **Headings**: Font size 3xl/2xl/lg with bold weight
- **Body**: Font size sm/base with regular weight
- **Utility**: Font size xs for secondary info

### Components
- Responsive grid layouts (1 col mobile, 2 col tablet, 3-4 col desktop)
- Loading skeletons for all async data
- Toast notifications via Sonner
- Modal dialogs for CRUD operations
- Pagination with smart ellipsis

## Axios Interceptor Details

The axios instance automatically:
1. Attaches `Authorization: Bearer {token}` header to all requests
2. Reads token from localStorage
3. Handles 401 responses by clearing storage and redirecting to login
4. Passes all errors to React Query for handling

## NextAuth Flow

1. User logs in with email/password
2. Credentials provider calls `/auth/login` endpoint
3. Backend returns `accessToken`, `refreshToken`, and `user` data
4. Tokens stored in JWT session
5. Session used for protected routes
6. Middleware checks session and role for `/admin` routes

## Protected Routes

Middleware in `middleware.ts` protects routes:
- `/admin/*` - Requires authentication and admin role
- `/dashboard/*` - Requires authentication

## Customization

### Adding New Categories Features
1. Update API service in `/app/lib/api-services/categories.ts`
2. Add component in `/app/components/categories/`
3. Use in `/app/admin/categories/page.tsx`

### Adding New Admin Pages
1. Create folder in `/app/admin/{feature}/`
2. Create `page.tsx` inside folder
3. Add navigation item in `sidebar-nav.tsx`
4. Add API service if needed in `/app/lib/api-services/`

### Styling
All components follow the design system in `globals.css`. Update color tokens there to change theme globally.

## Troubleshooting

### 401 Unauthorized Errors
- Check `NEXT_PUBLIC_BASE_URL` is correct
- Verify backend is running
- Ensure token is valid (not expired)

### CORS Issues
- Backend should allow requests from `http://localhost:3000`
- Check backend CORS configuration

### Environment Variables Not Loading
- Restart dev server after changing `.env.local`
- Ensure variables start with `NEXT_PUBLIC_` for client-side access

## Production Deployment

1. Generate secure `NEXTAUTH_SECRET`:
   ```bash
   openssl rand -base64 32
   ```

2. Set environment variables in deployment platform (Vercel, etc.)

3. Build and deploy:
   ```bash
   npm run build
   npm start
   ```

## Support

For API issues, ensure your backend is running and accessible at the configured `NEXT_PUBLIC_BASE_URL`.
