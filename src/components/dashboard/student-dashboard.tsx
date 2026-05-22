"use client";

import {
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Download,
  FileBadge2,
  FileText,
  WalletCards,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/section";
import { notices, studentTimeline } from "@/lib/data";
import { cn } from "@/lib/utils";

const progressItems = [
  { label: "Course progress", value: 68 },
  { label: "Attendance", value: 92 },
  { label: "Assignment score", value: 84 },
  { label: "Fee completion", value: 75 },
];

const materials = [
  { title: "HTML and CSS workbook", type: "PDF", size: "4.2 MB" },
  { title: "JavaScript practice set", type: "ZIP", size: "1.8 MB" },
  { title: "Project brief template", type: "DOCX", size: "820 KB" },
];

export function StudentDashboard() {
  return (
    <div className="section-shell py-8">
      <div className="mb-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-normal text-primary">Student dashboard</p>
          <h1 className="mt-2 text-4xl font-black tracking-normal">Welcome back, Puja</h1>
          <p className="mt-2 text-muted-foreground">
            Track your classes, progress, materials, fees, certificates, and updates.
          </p>
        </div>
        <Button type="button" variant="secondary">
          <Download aria-hidden className="size-4" />
          Download ID card
        </Button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <GlassCard className="p-0">
          <div className="border-b border-border p-6">
            <p className="text-sm font-black uppercase tracking-normal text-muted-foreground">Enrolled course</p>
            <h2 className="mt-2 text-2xl font-black">Advanced Diploma in Computer Applications</h2>
          </div>
          <div className="grid gap-5 p-6 md:grid-cols-2">
            {progressItems.map((item) => (
              <Progress key={item.label} {...item} />
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-[8px] bg-success/10 text-success">
              <BadgeCheck aria-hidden className="size-6" />
            </span>
            <div>
              <p className="text-sm font-black uppercase tracking-normal text-muted-foreground">Fee status</p>
              <h2 className="text-2xl font-black">Rs 10,500 paid</h2>
            </div>
          </div>
          <div className="mt-6 grid gap-3 text-sm">
            {[
              ["Next installment", "Jun 10, 2026"],
              ["Balance", "Rs 3,500"],
              ["Receipt", "GCTI-FEE-2026-118"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between rounded-[8px] bg-background p-3">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-bold">{value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-3">
        <Panel title="Class updates" icon={CalendarDays}>
          {studentTimeline.map((item) => (
            <div key={item.title} className="rounded-[8px] border border-border bg-background p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-bold">{item.title}</p>
                <span className="text-xs font-black text-primary">{item.date}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{item.status}</p>
            </div>
          ))}
        </Panel>

        <Panel title="Study materials" icon={BookOpen}>
          {materials.map((material) => (
            <div key={material.title} className="grid grid-cols-[1fr_auto] gap-3 rounded-[8px] border border-border bg-background p-4">
              <div>
                <p className="font-bold">{material.title}</p>
                <p className="text-sm text-muted-foreground">{material.type} - {material.size}</p>
              </div>
              <Button type="button" variant="ghost" size="sm" aria-label={`Download ${material.title}`}>
                <Download aria-hidden className="size-4" />
              </Button>
            </div>
          ))}
        </Panel>

        <Panel title="Results & certificates" icon={FileBadge2}>
          {[
            { label: "Latest result", value: "A+ / 94%" },
            { label: "Certificate ID", value: "GCTI-CERT-2026-1007" },
            { label: "Course completion", value: "Eligible after final project" },
          ].map((item) => (
            <div key={item.label} className="rounded-[8px] border border-border bg-background p-4">
              <p className="text-xs font-black uppercase tracking-normal text-muted-foreground">{item.label}</p>
              <p className="mt-1 font-bold">{item.value}</p>
            </div>
          ))}
        </Panel>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Assignments" icon={FileText}>
          {["Office automation case file", "Spreadsheet report", "Presentation deck"].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-[8px] border border-border bg-background p-4">
              <span className="font-bold">{item}</span>
              <span className={cn("rounded-[8px] px-3 py-1 text-xs font-black", index === 0 ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>
                {index === 0 ? "Submitted" : "Open"}
              </span>
            </div>
          ))}
        </Panel>
        <Panel title="Latest notices" icon={WalletCards}>
          {notices.map((notice) => (
            <div key={notice.title} className="rounded-[8px] border border-border bg-background p-4">
              <p className="font-bold">{notice.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{notice.body}</p>
            </div>
          ))}
        </Panel>
      </div>
    </div>
  );
}

function Progress({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm font-bold">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-3 rounded-full bg-muted">
        <div className="h-3 rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof BookOpen;
  children: React.ReactNode;
}) {
  return (
    <GlassCard>
      <div className="mb-5 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-[8px] bg-primary/10 text-primary">
          <Icon aria-hidden className="size-5" />
        </span>
        <h2 className="text-xl font-black">{title}</h2>
      </div>
      <div className="grid gap-3">{children}</div>
    </GlassCard>
  );
}
