"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { inputClass, labelClass, textareaClass } from "./form-styles";

const contactSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(10, "Enter a phone number"),
  subject: z.string().min(3, "Enter a subject"),
  message: z.string().min(10, "Write a short message"),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactValues) {
    setSubmitting(true);
    setStatus("idle");
    setMessage("");

    try {
      const supabase = createClient();
      if (!supabase) {
        setStatus("success");
        setMessage("Demo mode: message validated. Add Supabase env vars to save live messages.");
        reset();
        return;
      }

      const { error } = await supabase.from("contact_messages").insert(values);
      if (error) throw error;
      setStatus("success");
      setMessage("Message sent. The GCTI team will respond shortly.");
      reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input className={inputClass} placeholder="Your name" {...register("name")} />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <input className={inputClass} placeholder="+91 98765 43210" {...register("phone")} />
        </Field>
      </div>
      <Field label="Email" error={errors.email?.message}>
        <input type="email" className={inputClass} placeholder="you@example.com" {...register("email")} />
      </Field>
      <Field label="Subject" error={errors.subject?.message}>
        <input className={inputClass} placeholder="Admission, course, certificate..." {...register("subject")} />
      </Field>
      <Field label="Message" error={errors.message?.message}>
        <textarea className={textareaClass} placeholder="How can we help?" {...register("message")} />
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
      <Button type="submit" disabled={submitting}>
        <Send aria-hidden className="size-4" />
        {submitting ? "Sending..." : "Send message"}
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
