"use client";

import { useState } from "react";
import { SidebarNav } from "./sidebar-nav";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export function Sidebar() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    window.location.href = "/login";
  };

  return (
    <aside className="fixed left-0 top-0 w-64 border-r bg-white p-4 h-screen flex flex-col">
      {/* Logo */}
      <div className="mb-8 px-2">
        <Image
          src="/logo.png" 
          alt="DocHub Logo"
          width={140}
          height={40}
          className="h-auto w-auto"
        />
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto">
        <SidebarNav />
      </div>

      {/* Logout Button */}
      <div className="mt-auto pt-4 border-t">
        <Button
          onClick={() => setShowLogoutModal(true)}
          variant="ghost"
          className="w-full justify-start gap-3 text-slate-500 hover:text-destructive hover:bg-destructive/5"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </Button>
      </div>

      {/* Logout Confirmation Modal */}
      <Dialog open={showLogoutModal} onOpenChange={setShowLogoutModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">Confirm Logout</DialogTitle>
            <p className="text-center text-slate-500 py-4">
              Are you sure you want to log out? You will need to login again to access your dashboard.
            </p>
          </DialogHeader>
          <DialogFooter className="flex flex-row gap-3 sm:justify-center">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowLogoutModal(false)}
            >
              No, Cancel
            </Button>
            <Button 
              className="flex-1 bg-purple-600 hover:bg-purple-700"
              onClick={handleLogout}
            >
              Yes, Logout
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </aside>
  );
}