"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, Plus, Search, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/section";
import { adminModules, dashboardMetrics } from "@/lib/data";
import { cn } from "@/lib/utils";
import { inputClass } from "@/components/forms/form-styles";

const admissionsChart = [
  { month: "Jan", admissions: 42, fees: 8 },
  { month: "Feb", admissions: 58, fees: 10 },
  { month: "Mar", admissions: 73, fees: 13 },
  { month: "Apr", admissions: 64, fees: 12 },
  { month: "May", admissions: 84, fees: 18 },
  { month: "Jun", admissions: 96, fees: 21 },
];

const chartColors = {
  primary: "#155eef",
  accent: "#7c3aed",
  border: "#dbe6f5",
  muted: "#64748b",
};

const attendanceChart = [
  { day: "Mon", value: 91 },
  { day: "Tue", value: 88 },
  { day: "Wed", value: 94 },
  { day: "Thu", value: 92 },
  { day: "Fri", value: 90 },
  { day: "Sat", value: 86 },
];

export function AdminDashboard() {
  const [active, setActive] = useState("Courses");
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const visibleModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    return adminModules.filter((module) => module.label.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="section-shell py-8">
      <div className="mb-8 grid gap-4 xl:grid-cols-[1fr_auto] xl:items-end">
        <div>
          <p className="text-sm font-black uppercase tracking-normal text-primary">Admin dashboard</p>
          <h1 className="mt-2 text-4xl font-black tracking-normal">Institute operations</h1>
          <p className="mt-2 text-muted-foreground">
            Manage courses, students, admissions, notices, results, certificates, gallery, events, faculty, fees, and resources.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary">
            <Download aria-hidden className="size-4" />
            Export student data
          </Button>
          <Button type="button">
            <Send aria-hidden className="size-4" />
            Bulk publish notice
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <GlassCard key={metric.label}>
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-[8px] bg-primary/10 text-primary">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="rounded-[8px] bg-success/10 px-2 py-1 text-xs font-black text-success">
                  {metric.trend}
                </span>
              </div>
              <p className="mt-5 text-sm font-bold text-muted-foreground">{metric.label}</p>
              <p className="mt-1 text-3xl font-black">{metric.value}</p>
            </GlassCard>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <GlassCard className="min-h-80">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black">Admissions and fee momentum</h2>
            <span className="text-xs font-black text-muted-foreground">Monthly</span>
          </div>
          <div className="h-64">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={admissionsChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} />
                  <XAxis dataKey="month" stroke={chartColors.muted} />
                  <YAxis stroke={chartColors.muted} />
                  <Tooltip contentStyle={{ borderRadius: 8, borderColor: chartColors.border }} />
                  <Bar dataKey="admissions" fill={chartColors.primary} radius={[8, 8, 0, 0]} />
                  <Bar dataKey="fees" fill={chartColors.accent} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full animate-pulse rounded-[8px] bg-muted" />
            )}
          </div>
        </GlassCard>

        <GlassCard className="min-h-80">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-black">Attendance trend</h2>
            <span className="text-xs font-black text-success">Healthy</span>
          </div>
          <div className="h-64">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={attendanceChart}>
                  <defs>
                    <linearGradient id="attendance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={chartColors.accent} stopOpacity={0.5} />
                      <stop offset="95%" stopColor={chartColors.accent} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.border} />
                  <XAxis dataKey="day" stroke={chartColors.muted} />
                  <YAxis stroke={chartColors.muted} />
                  <Tooltip contentStyle={{ borderRadius: 8, borderColor: chartColors.border }} />
                  <Area type="monotone" dataKey="value" stroke={chartColors.accent} fill="url(#attendance)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full animate-pulse rounded-[8px] bg-muted" />
            )}
          </div>
        </GlassCard>
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[280px_1fr]">
        <GlassCard>
          <label className="relative block">
            <Search aria-hidden className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              className={cn(inputClass, "pl-11")}
              placeholder="Search modules"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <div className="mt-5 grid gap-2">
            {adminModules.map((module) => (
              <button
                key={module.label}
                type="button"
                onClick={() => setActive(module.label)}
                className={cn(
                  "flex items-center justify-between rounded-[8px] border border-border px-3 py-3 text-left text-sm font-bold transition",
                  active === module.label ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:text-foreground",
                )}
              >
                {module.label}
                <span>{module.count}</span>
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black uppercase tracking-normal text-primary">Manage</p>
              <h2 className="text-2xl font-black">{active}</h2>
            </div>
            <Button type="button">
              <Plus aria-hidden className="size-4" />
              Add new
            </Button>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {visibleModules.map((module) => {
              const Icon = module.icon;
              return (
                <div key={module.label} className="rounded-[8px] border border-border bg-background p-4">
                  <div className="flex items-center justify-between">
                    <span className="flex size-10 items-center justify-center rounded-[8px] bg-primary/10 text-primary">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span className="font-mono text-sm font-black">{module.count}</span>
                  </div>
                  <p className="mt-4 font-black">{module.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Create, edit, publish, export, and audit records.
                  </p>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
