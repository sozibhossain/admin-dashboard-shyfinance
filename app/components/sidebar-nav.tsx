"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  CloudUpload, // or FileText
  Crown,
  Settings,
} from "lucide-react";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/users", label: "Total Users", icon: Users },
  { href: "/admin/categories", label: "Categories List", icon: Users },
  { href: "/admin/documents", label: "Upload Document", icon: CloudUpload },
  { href: "/admin/plans", label: "Manage Plans", icon: Crown },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];


export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link key={item.href} href={item.href} className="w-full">
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                isActive
                  ? "bg-gradient-to-r from-[#8E54E9] to-[#4776E6] text-white shadow-md"
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              <Icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
              {item.label}
            </div>
          </Link>
        );
      })}
    </nav>
  );
}