import { SubmissionStatus } from "@prisma/client";
import { cn, toTitleCase } from "@/lib/utils";

const statusClasses: Record<SubmissionStatus, string> = {
  SUBMITTED: "bg-white/10 text-white border-white/10",
  UNDER_REVIEW: "bg-amber-500/15 text-amber-300 border-amber-500/20",
  SELECTED: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
  REJECTED: "bg-rose-500/15 text-rose-300 border-rose-500/20"
};

export function StatusPill({ status }: { status: SubmissionStatus }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-xs uppercase tracking-[0.3em]",
        statusClasses[status]
      )}
    >
      {toTitleCase(status)}
    </span>
  );
}
