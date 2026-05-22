"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarDays, FileBadge2, Play, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { tagline } from "@/lib/utils";

export function HeroScene() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 hero-grid" aria-hidden />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(248,251,255,0.94)_0%,rgba(248,251,255,0.78)_43%,rgba(248,251,255,0.28)_100%)] dark:bg-[linear-gradient(115deg,rgba(8,11,20,0.96)_0%,rgba(8,11,20,0.76)_46%,rgba(8,11,20,0.38)_100%)]" />

      <div className="section-shell relative grid items-center gap-10 py-16 sm:py-20 lg:min-h-[760px]">
        <div className="max-w-4xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-[8px] border border-border bg-card/75 px-3 py-2 text-sm font-bold text-primary shadow-sm backdrop-blur">
            <Sparkles aria-hidden className="size-4" />
            {tagline}
          </p>
          <h1 className="max-w-5xl text-balance text-5xl font-black tracking-normal sm:text-7xl lg:text-8xl">
            Build Your Digital Future with GCTI
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Professional computer training, certification programs, practical learning, and
            career-focused education.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/admission" size="lg">
              Apply online
              <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
            <ButtonLink href="/courses" variant="secondary" size="lg">
              <Play aria-hidden className="size-5" />
              Explore courses
            </ButtonLink>
          </div>
        </div>

        <motion.div
          aria-hidden
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="pointer-events-none absolute bottom-10 right-[6vw] hidden w-[min(34vw,500px)] 2xl:block"
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel rounded-[8px] p-5"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-xs font-black uppercase tracking-normal text-primary">Live platform</p>
                <p className="text-xl font-black">GCTI command center</p>
              </div>
              <div className="rounded-[8px] bg-success/12 px-3 py-1 text-xs font-black text-success">
                Online
              </div>
            </div>
            <div className="grid gap-3 pt-4">
              {[
                { icon: BadgeCheck, label: "Course completion", value: "84%" },
                { icon: FileBadge2, label: "Certificate verified", value: "QR ready" },
                { icon: CalendarDays, label: "Next workshop", value: "08 Jun" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-[8px] bg-background/72 p-4">
                    <span className="flex size-10 items-center justify-center rounded-[8px] bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-black">{item.label}</span>
                      <span className="block text-xs text-muted-foreground">Synced with Supabase</span>
                    </span>
                    <span className="font-mono text-sm font-black text-accent">{item.value}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
