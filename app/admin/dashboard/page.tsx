import Link from "next/link";
import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatsGrid } from "@/components/admin/stats-grid";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = {
  title: "Admin Dashboard"
};

export default async function AdminDashboardPage() {
  const session = await requireAdminSession();

  const [totalSubmissions, pendingReviews, approvedScripts, rejectedScripts, latestSubmissions] =
    await Promise.all([
      prisma.scriptSubmission.count(),
      prisma.scriptSubmission.count({
        where: {
          status: {
            in: ["SUBMITTED", "UNDER_REVIEW"]
          }
        }
      }),
      prisma.scriptSubmission.count({
        where: { status: "SELECTED" }
      }),
      prisma.scriptSubmission.count({
        where: { status: "REJECTED" }
      }),
      prisma.scriptSubmission.findMany({
        orderBy: { createdAt: "desc" },
        take: 5
      })
    ]);

  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-gold">Admin Dashboard</p>
            <h1 className="mt-3 font-serif text-5xl text-white">Welcome, {session.name}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
              Manage incoming projects, review pipeline health, and keep a clear record of editorial decisions.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="secondary">
              <Link href="/admin/submissions">Open Submission Manager</Link>
            </Button>
            <form action="/api/admin/logout" method="post">
              <Button type="submit" variant="ghost">
                Sign Out
              </Button>
            </form>
          </div>
        </div>

        <StatsGrid
          stats={{
            totalSubmissions,
            pendingReviews,
            approvedScripts,
            rejectedScripts
          }}
        />

        <Card className="rounded-[32px] p-0">
          <div className="flex items-center justify-between border-b border-white/10 p-6">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-gold">Latest Submissions</p>
              <h2 className="mt-2 font-serif text-3xl text-white">Recent entries to review</h2>
            </div>
            <Button asChild size="sm" variant="secondary">
              <Link href="/admin/submissions">View all</Link>
            </Button>
          </div>
          <div className="divide-y divide-white/5">
            {latestSubmissions.map((submission) => (
              <div className="flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between" key={submission.id}>
                <div>
                  <p className="font-medium text-white">{submission.scriptTitle}</p>
                  <p className="text-sm text-muted">
                    {submission.fullName} • {submission.directorName} • {submission.genre}
                  </p>
                </div>
                <p className="text-xs uppercase tracking-[0.3em] text-gold">{submission.status.replaceAll("_", " ")}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </main>
  );
}
