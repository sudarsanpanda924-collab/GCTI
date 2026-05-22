"use client";

import { BadgeCheck, Search, ShieldAlert } from "lucide-react";
import { useState } from "react";
import { inputClass } from "@/components/forms/form-styles";
import { Button } from "@/components/ui/button";
import { certificateRecords } from "@/lib/data";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type CertificateResult = {
  certificateId: string;
  student: string;
  course: string;
  issuedOn: string;
  status: string;
};

export function CertificateVerifier() {
  const [certificateId, setCertificateId] = useState("");
  const [result, setResult] = useState<CertificateResult | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  async function verify() {
    setLoading(true);
    setSearched(true);

    try {
      const supabase = createClient();
      const local = certificateRecords.find(
        (record) => record.certificateId.toLowerCase() === certificateId.trim().toLowerCase(),
      );

      if (!supabase) {
        setResult(local ?? null);
        return;
      }

      const { data, error } = await supabase
        .from("certificates")
        .select("certificate_number, student_name, course_title, issued_on, status")
        .eq("certificate_number", certificateId.trim())
        .maybeSingle();

      if (error) throw error;

      setResult(
        data
          ? {
              certificateId: data.certificate_number,
              student: data.student_name,
              course: data.course_title,
              issuedOn: data.issued_on,
              status: data.status,
            }
          : local ?? null,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            verify();
          }}
          className="glass-panel grid gap-3 rounded-[8px] p-4 sm:grid-cols-[1fr_auto]"
        >
          <label>
            <span className="sr-only">Certificate ID</span>
            <input
              className={inputClass}
              placeholder="Enter certificate ID, for example GCTI-CERT-2026-1007"
              value={certificateId}
              onChange={(event) => setCertificateId(event.target.value)}
            />
          </label>
          <Button type="submit" disabled={loading}>
            <Search aria-hidden className="size-4" />
            {loading ? "Checking..." : "Verify"}
          </Button>
        </form>

        {searched && (
          <div className="rounded-[8px] border border-border bg-card p-6">
            {result ? (
              <div className="grid gap-5 md:grid-cols-[auto_1fr]">
                <div className="flex size-14 items-center justify-center rounded-[8px] bg-success/10 text-success">
                  <BadgeCheck aria-hidden className="size-8" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-normal text-success">Certificate valid</p>
                  <h2 className="mt-1 text-2xl font-black">{result.student}</h2>
                  <div className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
                    <Info label="Certificate ID" value={result.certificateId} />
                    <Info label="Issued On" value={result.issuedOn} />
                    <Info label="Course" value={result.course} />
                    <Info label="Status" value={result.status} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-4">
                <ShieldAlert aria-hidden className="size-8 text-warning" />
                <div>
                  <p className="font-black">Certificate not found</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Check the ID and try again, or contact the institute office.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="rounded-[8px] border border-border bg-card p-6">
        <p className="text-sm font-black uppercase tracking-normal text-primary">QR verification</p>
        <QrMark value={certificateId || "GCTI-CERT-2026-1007"} />
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Printed certificates can include this QR pattern linked to the verification page.
        </p>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-black uppercase tracking-normal text-muted-foreground">{label}</p>
      <p className="mt-1 font-bold text-foreground">{value}</p>
    </div>
  );
}

function QrMark({ value }: { value: string }) {
  const hash = [...value].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (
    <div className="mt-5 grid aspect-square w-full grid-cols-9 gap-1 rounded-[8px] bg-background p-4">
      {Array.from({ length: 81 }).map((_, index) => {
        const active =
          index < 10 ||
          index > 70 ||
          index % 9 === 0 ||
          index % 9 === 8 ||
          (index * 7 + hash) % 5 === 0;
        return (
          <span
            key={index}
            className={cn("rounded-[3px]", active ? "bg-foreground" : "bg-muted")}
          />
        );
      })}
    </div>
  );
}
