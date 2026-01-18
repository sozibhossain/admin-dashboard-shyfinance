"use client";
import AdminLayout from "@/app/components/admin-layout";
import { PlansList } from "@/app/components/plans/plans-list";

export default function PlansPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <PlansList />
      </div>
    </AdminLayout>
  );
}
