import { ArrowRight, Clock, IndianRupee, Star, Users } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import type { Course } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

export function CourseCard({ course, compact = false }: { course: Course; compact?: boolean }) {
  const Icon = course.icon;

  return (
    <article className="group flex h-full flex-col rounded-[8px] border border-border bg-card p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10">
      <div className="flex items-start justify-between gap-4">
        <div className="flex size-12 items-center justify-center rounded-[8px] bg-primary/10 text-primary">
          <Icon aria-hidden className="size-6" />
        </div>
        <span className="rounded-[8px] bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
          {course.level}
        </span>
      </div>
      <div className="mt-5 flex-1">
        <p className="text-xs font-black uppercase tracking-normal text-accent">{course.category}</p>
        <h3 className="mt-2 text-xl font-black tracking-normal">{course.title}</h3>
        <p className={cn("mt-3 text-sm leading-6 text-muted-foreground", compact && "line-clamp-3")}>
          {course.summary}
        </p>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2 text-xs font-semibold text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Clock aria-hidden className="size-4 text-primary" />
          {course.duration}
        </span>
        <span className="flex items-center gap-1.5">
          <IndianRupee aria-hidden className="size-4 text-primary" />
          {formatCurrency(course.fees)}
        </span>
        <span className="flex items-center gap-1.5">
          <Users aria-hidden className="size-4 text-primary" />
          {course.students}+ learners
        </span>
        <span className="flex items-center gap-1.5">
          <Star aria-hidden className="size-4 fill-warning text-warning" />
          {course.rating}
        </span>
      </div>
      <ButtonLink href={`/courses/${course.slug}`} variant="secondary" className="mt-5 w-full">
        View details
        <ArrowRight aria-hidden className="size-4" />
      </ButtonLink>
    </article>
  );
}
