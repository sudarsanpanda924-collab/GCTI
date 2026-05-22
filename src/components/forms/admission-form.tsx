"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { inputClass, labelClass, textareaClass } from "./form-styles";

const admissionSchema = z.object({
  full_name: z.string().min(2, "Enter the student's full name"),
  father_name: z.string().min(2, "Enter father's name"),
  mother_name: z.string().min(2, "Enter mother's name"),
  date_of_birth: z.string().min(1, "Select date of birth"),
  gender: z.string().refine((value) => ["Male", "Female", "Other"].includes(value), {
    message: "Select gender",
  }),
  phone: z.string().min(10, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email"),
  address: z.string().min(8, "Enter full address"),
  qualification: z.string().min(2, "Enter qualification"),
  selected_course_slug: z.string().min(1, "Select a course"),
});

type AdmissionValues = z.infer<typeof admissionSchema>;

async function uploadAdmissionFile({
  file,
  bucket,
  prefix,
}: {
  file: File;
  bucket: string;
  prefix: string;
}) {
  const supabase = createClient();
  if (!supabase) return null;

  const extension = file.name.split(".").pop() || "bin";
  const path = `admissions/${crypto.randomUUID()}-${prefix}.${extension}`;
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) throw error;
  return path;
}

export function AdmissionForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<AdmissionValues>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      selected_course_slug: courses[0]?.slug,
    },
  });

  const onSubmit = async (values: AdmissionValues) => {
    setSubmitting(true);
    setStatus("idle");
    setMessage("");

    const form = document.querySelector<HTMLFormElement>("#admission-form");
    const photoInput = form?.elements.namedItem("passport_photo") as HTMLInputElement | null;
    const aadhaarInput = form?.elements.namedItem("aadhaar") as HTMLInputElement | null;
    const photo = photoInput?.files?.[0];
    const aadhaar = aadhaarInput?.files?.[0];

    if (!photo || !aadhaar) {
      setStatus("error");
      setMessage("Please upload both passport photo and Aadhaar document.");
      setSubmitting(false);
      return;
    }

    try {
      const supabase = createClient();

      if (!supabase) {
        setStatus("success");
        setMessage("Demo mode: admission data is valid. Add Supabase env vars to submit live records.");
        reset();
        form?.reset();
        return;
      }

      const [photoPath, aadhaarPath] = await Promise.all([
        uploadAdmissionFile({ file: photo, bucket: "student-photos", prefix: "photo" }),
        uploadAdmissionFile({ file: aadhaar, bucket: "documents", prefix: "aadhaar" }),
      ]);

      const { error } = await supabase.from("admissions").insert({
        ...values,
        passport_photo_path: photoPath,
        aadhaar_path: aadhaarPath,
        status: "submitted",
      });

      if (error) throw error;

      setStatus("success");
      setMessage("Admission submitted successfully. Our team will contact you soon.");
      reset();
      form?.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit admission right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form id="admission-form" onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" error={errors.full_name?.message}>
          <input className={inputClass} placeholder="Student full name" {...register("full_name")} />
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input className={inputClass} placeholder="+91 98765 43210" {...register("phone")} />
        </Field>
        <Field label="Father Name" error={errors.father_name?.message}>
          <input className={inputClass} placeholder="Father name" {...register("father_name")} />
        </Field>
        <Field label="Mother Name" error={errors.mother_name?.message}>
          <input className={inputClass} placeholder="Mother name" {...register("mother_name")} />
        </Field>
        <Field label="Date of Birth" error={errors.date_of_birth?.message}>
          <input type="date" className={inputClass} {...register("date_of_birth")} />
        </Field>
        <Field label="Gender" error={errors.gender?.message}>
          <select className={inputClass} {...register("gender")}>
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </Field>
        <Field label="Email" error={errors.email?.message}>
          <input type="email" className={inputClass} placeholder="student@example.com" {...register("email")} />
        </Field>
        <Field label="Qualification" error={errors.qualification?.message}>
          <input className={inputClass} placeholder="Class 10, Class 12, Graduate..." {...register("qualification")} />
        </Field>
        <Field label="Course Selection" error={errors.selected_course_slug?.message}>
          <select className={inputClass} {...register("selected_course_slug")}>
            {courses.map((course) => (
              <option key={course.slug} value={course.slug}>
                {course.title}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Passport Photo Upload">
          <FileInput name="passport_photo" accept="image/*" />
        </Field>
        <Field label="Aadhaar Upload">
          <FileInput name="aadhaar" accept="image/*,.pdf" />
        </Field>
      </div>

      <Field label="Address" error={errors.address?.message}>
        <textarea className={textareaClass} placeholder="Full address" {...register("address")} />
      </Field>

      {message && (
        <div
          className={cn(
            "rounded-[8px] border p-4 text-sm font-semibold",
            status === "success"
              ? "border-success/30 bg-success/10 text-success"
              : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300",
          )}
        >
          {message}
        </div>
      )}

      <Button type="submit" size="lg" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit admission"}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

function FileInput({ name, accept }: { name: string; accept: string }) {
  return (
    <span className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[8px] border border-dashed border-border bg-background px-4 text-sm font-semibold text-muted-foreground">
      <UploadCloud aria-hidden className="size-5 text-primary" />
      <input name={name} type="file" accept={accept} className="w-full text-sm" required />
    </span>
  );
}
