import { z } from "zod";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const allowedDocumentTypes = ["application/pdf"];
const allowedMoodboardTypes = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

const fileSchema = (allowedTypes: string[], required: boolean) =>
  z
    .instanceof(File, { message: "Please upload a file." })
    .refine((file) => !required || file.size > 0, "Please upload a file.")
    .refine((file) => file.size <= MAX_FILE_SIZE, "Files must be 10MB or smaller.")
    .refine(
      (file) => !file.size || allowedTypes.includes(file.type),
      "Unsupported file type uploaded."
    );

export const submissionSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  email: z.string().email("A valid email is required."),
  phone: z.string().min(7, "Phone number is required."),
  directorName: z.string().min(2, "Director name is required."),
  scriptTitle: z.string().min(2, "Script title is required."),
  genre: z.string().min(2, "Genre is required."),
  scriptDuration: z.string().min(1, "Script duration is required."),
  synopsis: z.string().min(40, "Synopsis should be at least 40 characters."),
  directorVision: z.string().min(40, "Director vision should be at least 40 characters."),
  pdf: fileSchema(allowedDocumentTypes, true),
  moodboard: z
    .union([fileSchema(allowedMoodboardTypes, false), z.null(), z.undefined()])
    .optional()
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email."),
  password: z.string().min(8, "Password must be at least 8 characters.")
});

export const reviewUpdateSchema = z.object({
  status: z.enum(["SUBMITTED", "UNDER_REVIEW", "SELECTED", "REJECTED"]),
  note: z.string().max(2000).optional()
});

export type SubmissionInput = z.infer<typeof submissionSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ReviewUpdateInput = z.infer<typeof reviewUpdateSchema>;
