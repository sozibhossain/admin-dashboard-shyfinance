"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPlans, deletePlan } from "@/app/lib/api-services/plans";
import { PlanModal } from "./plan-modal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Plus, Edit2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import AdminLayout from "../admin-layout";

export function PlansList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["plans"],
    queryFn: () => getPlans(),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deletePlan(id),
    onSuccess: () => {
      toast.success("Plan deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["plans"] });
      setDeleteId(null);
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete plan");
    },
  });

  const handleEdit = (plan: any) => {
    setEditingPlan(plan);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const plans = data?.data?.items || [];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array(2)
          .fill(0)
          .map((_, i) => (
            <Skeleton key={i} className="h-96 w-full rounded-lg" />
          ))}
      </div>
    );
  }

  return (
    
      <div>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Flexible Plan
              </h1>
              <p className="text-gray-600 mt-1">
                Create a plan that works best for you and your team
              </p>
            </div>
            <Button
              onClick={() => {
                setEditingPlan(null);
                setIsModalOpen(true);
              }}
              className="bg-purple-600 hover:bg-purple-700 gap-2"
            >
              <Plus className="h-4 w-4" />
              Add New Plan
            </Button>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 mb-4">No plans yet</p>
                <Button
                  onClick={() => {
                    setEditingPlan(null);
                    setIsModalOpen(true);
                  }}
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Create Your First Plan
                </Button>
              </div>
            ) : (
              plans.map((plan) => (
                <div
                  key={plan._id}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition"
                >
                  {/* Plan Header */}
                  <h3 className="text-xl font-bold text-gray-900">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600 ml-2">/month</span>
                  </div>

                  {/* Benefits */}
                  <ul className="mt-6 space-y-3">
                    {plan.benefits.map((benefit: any, idx: number) => (
                      <li key={idx} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-purple-600 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">
                          {benefit.text || benefit}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-6 flex gap-2">
                    <Button
                      onClick={() => handleEdit(plan)}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 gap-2"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button
                      onClick={() => handleDelete(plan._id)}
                      variant="outline"
                      size="icon"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Modals */}
        <PlanModal
          open={isModalOpen}
          onOpenChange={(open) => {
            setIsModalOpen(open);
            if (!open) setEditingPlan(null);
          }}
          editingPlan={editingPlan}
          onSuccess={() =>
            queryClient.invalidateQueries({ queryKey: ["plans"] })
          }
        />

        <AlertDialog
          open={!!deleteId}
          onOpenChange={(open) => !open && setDeleteId(null)}
        >
          <AlertDialogContent>
            <AlertDialogTitle>Delete Plan</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this plan? This action cannot be
              undone.
            </AlertDialogDescription>
            <div className="flex justify-end gap-2">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => deleteId && deleteMutation.mutate(deleteId)}
                className="bg-red-600 hover:bg-red-700"
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>
      </div>
  );
}
