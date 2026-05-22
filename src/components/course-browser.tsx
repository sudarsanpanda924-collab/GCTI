"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CourseCard } from "@/components/course-card";
import { inputClass } from "@/components/forms/form-styles";
import { courseCategories, courses } from "@/lib/data";
import { cn } from "@/lib/utils";

export function CourseBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      const categoryMatch = category === "All" || course.category === category;
      const queryMatch =
        !q ||
        [course.title, course.summary, course.category, course.instructor, ...course.tools]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return categoryMatch && queryMatch;
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      <div className="glass-panel grid gap-4 rounded-[8px] p-4 md:grid-cols-[1fr_auto]">
        <label className="relative">
          <span className="sr-only">Search courses</span>
          <Search aria-hidden className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            className={cn(inputClass, "pl-11")}
            placeholder="Search by course, tool, instructor, or career"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="flex gap-2 overflow-x-auto scrollbar-none">
          {courseCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={cn(
                "h-12 shrink-0 rounded-[8px] border border-border px-4 text-sm font-bold transition",
                category === item
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((course) => (
          <CourseCard key={course.slug} course={course} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-[8px] border border-dashed border-border bg-card p-10 text-center">
          <p className="text-lg font-black">No courses found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search term or category.
          </p>
        </div>
      )}
    </div>
  );
}
