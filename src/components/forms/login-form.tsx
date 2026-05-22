"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, LogIn, Mail } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button, ButtonLink } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { inputClass, labelClass } from "./form-styles";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm({ role }: { role: "student" | "admin" }) {
  const router = useRouter();
  const params = useSearchParams();
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "demo">("idle");
  const [submitting, setSubmitting] = useState(false);
  const dashboardPath = role === "admin" ? "/admin/dashboard" : "/student/dashboard";
  const nextPath = params.get("next") || dashboardPath;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginValues) {
    setSubmitting(true);
    setStatus("idle");
    setMessage("");

    try {
      const supabase = createClient();
      if (!supabase) {
        setStatus("demo");
        setMessage("Demo mode: Supabase env vars are not configured, so live authentication is paused.");
        return;
      }

      const { error } = await supabase.auth.signInWithPassword(values);
      if (error) throw error;
      router.push(nextPath);
      router.refresh();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5">
      <label>
        <span className={labelClass}>Email</span>
        <span className="relative block">
          <Mail aria-hidden className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input className={cn(inputClass, "pl-11")} type="email" placeholder={`${role}@gcti.edu.in`} {...register("email")} />
        </span>
        {errors.email && <span className="mt-1 block text-xs font-semibold text-red-600">{errors.email.message}</span>}
      </label>
      <label>
        <span className={labelClass}>Password</span>
        <span className="relative block">
          <LockKeyhole aria-hidden className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input className={cn(inputClass, "pl-11")} type="password" placeholder="Enter password" {...register("password")} />
        </span>
        {errors.password && <span className="mt-1 block text-xs font-semibold text-red-600">{errors.password.message}</span>}
      </label>

      {message && (
        <div
          className={cn(
            "rounded-[8px] border p-4 text-sm font-semibold",
            status === "demo"
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300",
          )}
        >
          {message}
        </div>
      )}

      <Button type="submit" disabled={submitting}>
        <LogIn aria-hidden className="size-4" />
        {submitting ? "Signing in..." : `Sign in as ${role}`}
      </Button>
      <ButtonLink href={dashboardPath} variant="secondary">
        Open demo dashboard
      </ButtonLink>
    </form>
  );
}
