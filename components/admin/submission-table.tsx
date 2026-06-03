"use client";

import { SubmissionStatus } from "@prisma/client";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { statusOptions } from "@/lib/constants";
import { formatDate, toTitleCase } from "@/lib/utils";
import { SubmissionWithNotes } from "@/types";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { StatusPill } from "@/components/admin/status-pill";

export function SubmissionTable({ submissions }: { submissions: SubmissionWithNotes[] }) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function updateSubmission(id: string, status: SubmissionStatus, note?: string) {
    setLoadingId(id);
    try {
      const response = await fetch(`/api/submissions/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status, note })
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Update failed.");
      }

      toast.success("Submission updated.");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update submission.");
    } finally {
      setLoadingId(null);
    }
  }

  if (!submissions.length) {
    return <div className="glass-card rounded-[28px] p-10 text-center text-muted">No submissions yet.</div>;
  }

  return (
    <div className="space-y-6">
      {submissions.map((submission) => (
        <article className="glass-card rounded-[32px] p-6" key={submission.id}>
          <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-gold">{submission.genre}</p>
                  <h3 className="mt-2 font-serif text-3xl text-white">{submission.scriptTitle}</h3>
                </div>
                <StatusPill status={submission.status} />
              </div>

              <div className="grid gap-4 text-sm text-muted md:grid-cols-2">
                <p><span className="text-white">Submitted By:</span> {submission.fullName}</p>
                <p><span className="text-white">Director:</span> {submission.directorName}</p>
                <p><span className="text-white">Email:</span> {submission.email}</p>
                <p><span className="text-white">Phone:</span> {submission.phone}</p>
                <p><span className="text-white">Duration:</span> {submission.scriptDuration}</p>
                <p><span className="text-white">Created:</span> {formatDate(submission.createdAt)}</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gold">Synopsis</p>
                <p className="mt-3 text-sm leading-8 text-muted">{submission.synopsis}</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gold">Director Vision</p>
                <p className="mt-3 text-sm leading-8 text-muted">{submission.directorVision}</p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="sm" variant="secondary">
                  <a href={`/api/download/${submission.id}?file=pdf`}>Download Script PDF</a>
                </Button>
                {submission.moodboardUrl ? (
                  <Button asChild size="sm" variant="secondary">
                    <a href={`/api/download/${submission.id}?file=moodboard`}>Download Moodboard</a>
                  </Button>
                ) : null}
              </div>

              {submission.reviewNotes.length ? (
                <div className="space-y-3 rounded-[24px] border border-white/10 bg-black/20 p-4">
                  <p className="text-sm uppercase tracking-[0.3em] text-gold">Review Notes</p>
                  {submission.reviewNotes.map((note) => (
                    <div className="border-t border-white/5 pt-3 text-sm text-muted first:border-t-0 first:pt-0" key={note.id}>
                      <p className="text-white">{note.admin.name}</p>
                      <p className="mt-2 leading-7">{note.note}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.25em] text-zinc-500">
                        {formatDate(note.createdAt)}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>

            <SubmissionUpdatePanel
              loading={loadingId === submission.id}
              onSave={updateSubmission}
              submissionId={submission.id}
              submissionStatus={submission.status}
            />
          </div>
        </article>
      ))}
    </div>
  );
}

function SubmissionUpdatePanel({
  submissionId,
  submissionStatus,
  onSave,
  loading
}: {
  submissionId: string;
  submissionStatus: SubmissionStatus;
  onSave: (id: string, status: SubmissionStatus, note?: string) => Promise<void>;
  loading: boolean;
}) {
  const [status, setStatus] = useState<SubmissionStatus>(submissionStatus);
  const [note, setNote] = useState("");

  return (
    <div className="rounded-[28px] border border-white/10 bg-black/25 p-5">
      <p className="text-sm uppercase tracking-[0.35em] text-gold">Review Controls</p>
      <div className="mt-5 space-y-4">
        <Select
          onChange={(event) => setStatus(event.target.value as SubmissionStatus)}
          options={statusOptions.map((option) => ({
            label: option.label,
            value: option.value
          }))}
          value={status}
        />
        <Textarea
          onChange={(event) => setNote(event.target.value)}
          placeholder={`Add a ${toTitleCase(status)} note for the filmmaker record...`}
          rows={8}
          value={note}
        />
        <Button className="w-full" onClick={() => void onSave(submissionId, status, note)} type="button">
          {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          {loading ? "Saving..." : "Save Update"}
        </Button>
      </div>
    </div>
  );
}
