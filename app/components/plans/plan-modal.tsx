"use client";

import React, { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  createPlan,
  updatePlan,
  type CreatePlanPayload,
} from "@/app/lib/api-services/plans";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { X, Plus } from "lucide-react";

interface PlanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  editingPlan?: any;
}

export function PlanModal({
  open,
  onOpenChange,
  onSuccess,
  editingPlan,
}: PlanModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    benefits: [] as string[],
  });

  const [benefitInput, setBenefitInput] = useState("");

  // Critical Fix: Sync state with editingPlan when modal opens
  useEffect(() => {
    if (open) {
      if (editingPlan) {
        setFormData({
          name: editingPlan.name || "",
          price: editingPlan.price?.toString() || "",
          benefits:
            editingPlan.benefits?.map((b: any) =>
              typeof b === "string" ? b : b.text,
            ) || [],
        });
      } else {
        // Reset for new plan
        setFormData({ name: "", price: "", benefits: [] });
      }
    }
  }, [editingPlan, open]);

  const createMutation = useMutation({
    mutationFn: (payload: CreatePlanPayload) => createPlan(payload),
    onSuccess: () => {
      toast.success("Plan created successfully");
      onOpenChange(false);
      onSuccess?.();
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to create plan");
    },
  });

  const updateMutation = useMutation({
    mutationFn: (payload: CreatePlanPayload) =>
      updatePlan(editingPlan._id, payload),
    onSuccess: () => {
      toast.success("Plan updated successfully");
      onOpenChange(false);
      onSuccess?.();
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update plan");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.price || formData.benefits.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }

    const payload: CreatePlanPayload = {
      name: formData.name,
      price: Number(formData.price),
      benefits: formData.benefits,
    };

    if (editingPlan) {
      updateMutation.mutate(payload);
    } else {
      createMutation.mutate(payload);
    }
  };

  const addBenefit = () => {
    if (benefitInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        benefits: [...prev.benefits, benefitInput.trim()],
      }));
      setBenefitInput("");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>
            {editingPlan ? "Edit Plan" : "Add New Plan"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Plan Name</label>
            <Input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Basic, Premium..."
            />
          </div>

          <div>
            <label className="text-sm font-medium">Price ($/month)</label>
            <Input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Benefits</label>
            <div className="flex gap-2 mb-2">
              <Input
                value={benefitInput}
                onChange={(e) => setBenefitInput(e.target.value)}
                placeholder="Add a benefit..."
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addBenefit();
                  }
                }}
              />
              <Button
                type="button"
                onClick={addBenefit}
                variant="secondary"
                size="sm"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <div className="max-h-32 overflow-y-auto space-y-2">
              {formData.benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-2 rounded border"
                >
                  <span className="text-xs text-gray-700">{benefit}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        benefits: formData.benefits.filter(
                          (_, i) => i !== index,
                        ),
                      })
                    }
                    className="text-red-500 hover:text-red-700"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button
              type="button"
              variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-purple-600"
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              {editingPlan ? "Update Plan" : "Create Plan"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
