# DocHub Admin Dashboard - Setup Guide

## Installation

1. Install dependencies:
```bash
npm install
# or
pnpm install
```

2. Copy the environment file:
```bash
cp .env.local.example .env.local
```

3. Update `.env.local` with your API configuration:
```
NEXT_PUBLIC_BASE_URL=your_api_base_url
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=your_nextauth_url
```

4. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Implemented

### 1. **Sidebar Navigation**
- Dashboard
- Total Users
- Upload Document
- **Categories** (New)
- Manage Plans
- Settings
- Logout

### 2. **Categories Management**
- **Get All Categories** with pagination
- **Add New Category** via modal
- **Edit Category** via modal
- **Delete Category** with confirmation dialog
- Search functionality
- Loading skeletons for better UX

### 3. **Architecture**

#### API Layer (`/app/lib/api-services/`)
- Centralized API services using Axios
- Axios interceptor for token management
- TypeScript interfaces for type safety
- Error handling

#### Components (`/app/components/`)
- `Sidebar` - Main navigation sidebar with logo and logout
- `SidebarNav` - Navigation items with active state
- `AdminLayout` - Main dashboard layout with header and content
- `CategoriesList` - Full category management interface
- `CategoryModal` - Add/Edit category modal
- `DeleteCategoryDialog` - Delete confirmation dialog

#### Page (`/app/admin/categories/`)
- React Query setup with QueryClientProvider
- Sonner toast notifications
- Responsive layout

### 4. **Technologies Used**
- **Next.js 16** - App Router
- **React Query (TanStack Query)** - Data fetching and caching
- **Axios** - HTTP client with interceptors
- **shadcn/ui** - UI components
- **Tailwind CSS** - Styling
- **Sonner** - Toast notifications
- **Lucide React** - Icons
- **TypeScript** - Type safety

### 5. **API Endpoints Used**
- `GET /categories` - Get all categories with pagination
- `POST /categories` - Create new category
- `PATCH /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category

## Key Implementation Details

### Authentication Flow
- Token stored in localStorage
- Axios interceptor automatically adds token to requests
- Failed auth redirects to login page

### Data Management
- React Query handles all server state
- Automatic cache invalidation on mutations
- Pagination support (10 items per page)
- Search with debounced query

### UI/UX
- Loading skeletons during data fetch
- Toast notifications for success/error
- Modal dialogs for CRUD operations
- Confirmation dialog for deletion
- Responsive design with mobile support
- Purple accent color matching the design

## API Response Format

All API responses follow this format:
```json
{
  "success": true,
  "message": "Success message",
  "data": {
    "items": [...],
    "total": 5,
    "page": 1,
    "limit": 10
  }
}
```

## Next Steps

1. Implement dashboard overview page
2. Implement users management
3. Implement documents management
4. Add authentication pages (login, forgot password)
5. Add user profile settings
