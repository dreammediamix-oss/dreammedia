import { Production, ReviewNote, ScriptSubmission, SubmissionStatus } from "@prisma/client";

export type SubmissionWithNotes = ScriptSubmission & {
  reviewNotes: (ReviewNote & {
    admin: {
      name: string;
      email: string;
    };
  })[];
};

export type ProductionCard = Pick<
  Production,
  "id" | "title" | "category" | "stage" | "year" | "runtime" | "logline" | "imageUrl" | "highlighted"
>;

export type DashboardStats = {
  totalSubmissions: number;
  pendingReviews: number;
  approvedScripts: number;
  rejectedScripts: number;
};

export type SubmissionUpdatePayload = {
  status: SubmissionStatus;
  note?: string;
};
