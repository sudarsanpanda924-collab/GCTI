import { StudentDashboard } from "@/components/dashboard/student-dashboard";
import { makeMetadata } from "@/lib/utils";

export const metadata = makeMetadata({
  title: "Student Dashboard",
  path: "/student/dashboard",
  description: "GCTI student dashboard for profile, courses, progress, notices, results, certificates, fees, attendance, assignments, and materials.",
});

export default function StudentDashboardPage() {
  return <StudentDashboard />;
}
