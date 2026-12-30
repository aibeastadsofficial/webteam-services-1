import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import {
  getAgencySnapshot,
  listEnquiries,
} from "@/lib/db";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const snapshot = getAgencySnapshot();
  const enquiries = listEnquiries();

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      initialSnapshot={snapshot}
      initialEnquiries={enquiries}
    />
  );
}
