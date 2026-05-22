import { AdminDashboard } from "@/components/dashboard/admin-dashboard";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Admin Dashboard",
  path: "/admin/dashboard",
  description: "GCTI admin dashboard for analytics, courses, students, admissions, notices, results, certificates, gallery, events, faculty, fees, and resources.",
});

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
