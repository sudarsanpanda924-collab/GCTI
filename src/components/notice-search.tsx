"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { inputClass } from "@/components/forms/form-styles";
import { notices } from "@/lib/data";
import { cn } from "@/lib/utils";

export function NoticeSearch() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notices.filter((notice) =>
      [notice.title, notice.audience, notice.priority, notice.body]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  return (
    <div className="space-y-6">
      <label className="relative block">
        <span className="sr-only">Search notices</span>
        <Search aria-hidden className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          className={cn(inputClass, "pl-11")}
          placeholder="Search latest announcements"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div className="grid gap-4">
        {filtered.map((notice) => (
          <article key={notice.title} className="rounded-[8px] border border-border bg-card p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[8px] bg-primary/10 px-3 py-1 text-xs font-black text-primary">
                {notice.priority}
              </span>
              <span className="text-xs font-semibold text-muted-foreground">{notice.date}</span>
              <span className="text-xs font-semibold text-muted-foreground">{notice.audience}</span>
            </div>
            <h2 className="mt-3 text-xl font-black">{notice.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{notice.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
