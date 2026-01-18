"use client";

import { useState } from "react";
import AdminLayout from "@/app/components/admin-layout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Eye, EyeOff } from "lucide-react";
import { changePassword } from "@/app/lib/api-services/auth"; // Adjust path to your auth service
import { toast } from "sonner";

export default function SettingsPage() {
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const toggleVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleUpdate = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    try {
      await changePassword({
        oldPassword: formData.oldPassword,
        newPassword: formData.newPassword,
      });
      toast.success("Password updated successfully");
      setFormData({ oldPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      toast.error("Failed to update password");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Setting</h1>
          <p className="text-sm text-gray-500">Edit your personal information</p>
        </div>

        {/* Profile Info Card */}
        <Card className="p-6 flex items-center gap-4 shadow-sm border-gray-200">
          <Avatar className="h-20 w-20">
            <AvatarImage src="/admin-avatar.png" />
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-semibold">Mr. Arshadul Mokaddis</h2>
            <p className="text-sm text-gray-500">@admin</p>
          </div>
        </Card>

        {/* Change Password Card */}
        <Card className="p-8 shadow-sm border-gray-200">
          <h3 className="text-lg font-semibold mb-6">Change password</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Current Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Current Password</label>
              <div className="relative">
                <Input
                  type={showPasswords.current ? "text" : "password"}
                  placeholder="••••••••••••"
                  className="pr-10 bg-gray-50/50 border-purple-200 focus-visible:ring-purple-500"
                  value={formData.oldPassword}
                  onChange={(e) => setFormData({...formData, oldPassword: e.target.value})}
                />
                <button 
                  onClick={() => toggleVisibility('current')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords.current ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">New Password</label>
              <div className="relative">
                <Input
                  type={showPasswords.new ? "text" : "password"}
                  placeholder="••••••••••••"
                  className="pr-10 bg-gray-50/50 border-purple-200 focus-visible:ring-purple-500"
                  value={formData.newPassword}
                  onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                />
                <button 
                  onClick={() => toggleVisibility('new')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords.new ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm New Password */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Confirm New Password</label>
              <div className="relative">
                <Input
                  type={showPasswords.confirm ? "text" : "password"}
                  placeholder="••••••••••••"
                  className="pr-10 bg-gray-50/50 border-purple-200 focus-visible:ring-purple-500"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                />
                <button 
                  onClick={() => toggleVisibility('confirm')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPasswords.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button 
              onClick={handleUpdate}
              className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:opacity-90 px-8 py-2 h-auto text-white rounded-lg shadow-md"
            >
              Save Changes
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}