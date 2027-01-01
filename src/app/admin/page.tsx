import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { listEnquiries, listProjects, analyticsSummary } from "@/lib/db";
import AdminPanel from "./AdminPanel";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const [enquiries, projects, analyticsResult] = await Promise.all([listEnquiries(), listProjects(false), analyticsSummary()]);
  const analytics = analyticsResult as unknown as React.ComponentProps<typeof AdminPanel>["analytics"];
  return (
    <section className="pb-24 pt-[120px]">
      <div className="container-x">
        <AdminPanel enquiries={enquiries} projects={projects} analytics={analytics} />
      </div>
    </section>
  );
}
