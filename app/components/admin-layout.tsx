'use client'

import { Sidebar } from './sidebar'
import { Bell, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

interface AdminLayoutProps {
  children: React.ReactNode
}

//   function AdminLayout({ children }: AdminLayoutProps) {
//   return (
//     <div className="flex h-screen bg-gray-50">
//       <Sidebar />
//       <main className="flex-1 ml-56 flex flex-col">
//         <header className="border-b bg-white px-8 py-4 flex items-center justify-between">
//           <div className="flex items-center flex-1 gap-4">
//             <div className="relative flex-1 max-w-xs">
//               <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
//               <Input
//                 placeholder="Search users, documents..."
//                 className="pl-10 h-9 text-sm"
//               />
//             </div>
//           </div>
//           <div className="flex items-center gap-4">
//             <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
//               <Bell className="h-5 w-5 text-gray-600" />
//               <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
//             </button>
//             <div className="flex items-center gap-3 pl-4 border-l">
//               <div className="text-right">
//                 <p className="text-sm font-medium text-gray-900">Mr. Arshadul Mokaddis</p>
//                 <p className="text-xs text-gray-500">Admin User</p>
//               </div>
//               <Avatar className="h-8 w-8">
//                 <AvatarImage src="/placeholder-user.jpg" />
//                 <AvatarFallback>AM</AvatarFallback>
//               </Avatar>
//             </div>
//           </div>
//         </header>
//         <div className="flex-1 overflow-auto p-8">
//           {children}
//         </div>
//       </main>
//     </div>
//   )
// }

const AdminLayout = ({ children }: AdminLayoutProps) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 ml-56 flex flex-col">
        <header className="border-b bg-white px-8 py-4 flex items-center justify-between">
          <div className="flex items-center flex-1 gap-4">
            <div className="relative flex-1 max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search users, documents..."
                className="pl-10 h-9 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center gap-3 pl-4 border-l">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Mr. Arshadul Mokaddis</p>
                <p className="text-xs text-gray-500">Admin User</p>
              </div>
              <Avatar className="h-8 w-8">
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </main>
    </div>
  )
}

export default AdminLayout
