import { requireAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { SubmissionTable } from "@/components/admin/submission-table";

export const metadata = {
  title: "Submission Manager"
};

export default async function SubmissionManagerPage() {
  await requireAdminSession();

  const submissions = await prisma.scriptSubmission.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      reviewNotes: {
        include: {
          admin: {
            select: {
              name: true,
              email: true
            }
          }
        },
        orderBy: { createdAt: "desc" }
      }
    }
  });

  return (
    <main className="min-h-screen bg-background px-6 py-12 text-foreground">
      <div className="mx-auto max-w-7xl space-y-10">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-gold">Submission Manager</p>
          <h1 className="mt-3 font-serif text-5xl text-white">Script Review Workspace</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
            Review full submission packets, download files, update statuses, and preserve decision notes for the DreamMedia team.
          </p>
        </div>

        <SubmissionTable submissions={submissions} />
      </div>
    </main>
  );
}
