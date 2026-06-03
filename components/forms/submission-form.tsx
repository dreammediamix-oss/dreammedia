"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Upload } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { submissionSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FormValues = {
  fullName: string;
  email: string;
  phone: string;
  directorName: string;
  scriptTitle: string;
  genre: string;
  scriptDuration: string;
  synopsis: string;
  directorVision: string;
  pdf: FileList;
  moodboard?: FileList;
};

export function SubmissionForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(
      submissionSchema.omit({
        pdf: true,
        moodboard: true
      })
    )
  });

  const onSubmit = handleSubmit(async (values, event) => {
    setIsSubmitting(true);

    try {
      const form = new FormData();
      form.append("fullName", values.fullName);
      form.append("email", values.email);
      form.append("phone", values.phone);
      form.append("directorName", values.directorName);
      form.append("scriptTitle", values.scriptTitle);
      form.append("genre", values.genre);
      form.append("scriptDuration", values.scriptDuration);
      form.append("synopsis", values.synopsis);
      form.append("directorVision", values.directorVision);

      const pdf = values.pdf?.[0];
      const moodboard = values.moodboard?.[0];

      if (!pdf) {
        toast.error("Please upload your script PDF.");
        setIsSubmitting(false);
        return;
      }

      form.append("pdf", pdf);
      if (moodboard) {
        form.append("moodboard", moodboard);
      }

      const response = await fetch("/api/submissions", {
        method: "POST",
        body: form
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Submission failed.");
      }

      toast.success("Submission received. Check your inbox for confirmation.");
      reset();
      event?.target?.reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  });

  return (
    <form className="grid gap-6" onSubmit={onSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <Field error={errors.fullName?.message} label="Full Name">
          <Input {...register("fullName")} placeholder="Your full name" />
        </Field>
        <Field error={errors.email?.message} label="Email">
          <Input {...register("email")} placeholder="you@example.com" type="email" />
        </Field>
        <Field error={errors.phone?.message} label="Phone">
          <Input {...register("phone")} placeholder="+91 98765 43210" />
        </Field>
        <Field error={errors.directorName?.message} label="Director Name">
          <Input {...register("directorName")} placeholder="Director attached to the project" />
        </Field>
        <Field error={errors.scriptTitle?.message} label="Script Title">
          <Input {...register("scriptTitle")} placeholder="Title of your short film" />
        </Field>
        <Field error={errors.genre?.message} label="Genre">
          <Input {...register("genre")} placeholder="Drama, Thriller, Romance..." />
        </Field>
      </div>

      <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
        <Field error={errors.scriptDuration?.message} label="Script Duration">
          <Input {...register("scriptDuration")} placeholder="e.g. 15 minutes" />
        </Field>
        <Field error={undefined} label="PDF Upload">
          <Input accept=".pdf,application/pdf" {...register("pdf")} type="file" />
        </Field>
      </div>

      <Field error={errors.synopsis?.message} label="Synopsis">
        <Textarea {...register("synopsis")} placeholder="Summarize the story, emotional hook, and central conflict." />
      </Field>

      <Field error={errors.directorVision?.message} label="Director Vision">
        <Textarea
          {...register("directorVision")}
          placeholder="Describe the tone, visual language, references, and why DreamMedia should consider the film."
        />
      </Field>

      <Field error={undefined} label="Optional Moodboard Upload">
        <Input accept=".pdf,image/*" {...register("moodboard")} type="file" />
      </Field>

      <div className="glass-card rounded-[28px] p-5 text-sm leading-7 text-muted">
        Upload your script as a PDF. Moodboards may be PDF, JPG, PNG, or WebP. Each file can be up to 10MB.
      </div>

      <Button className="w-full sm:w-fit" size="lg" type="submit">
        {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        {isSubmitting ? "Submitting..." : "Submit Script"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </div>
  );
}
