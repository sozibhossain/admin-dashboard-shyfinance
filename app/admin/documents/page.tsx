"use client";

import AdminLayout from "@/app/components/admin-layout";
import { DocumentsList } from "@/app/components/documents/documents-list";

export default function DocumentsPage() {
  return (
    <AdminLayout>
      <>
        <div className="space-y-6">
          <DocumentsList />
        </div>
      </>
    </AdminLayout>
  );
}
