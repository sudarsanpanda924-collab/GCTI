import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)}>
      <span className="flex size-11 items-center justify-center rounded-[8px] bg-primary text-primary-foreground shadow-lg shadow-blue-500/20">
        <GraduationCap aria-hidden className="size-6" />
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-black tracking-normal">GCTI</span>
        <span className="block max-w-36 text-xs font-medium text-muted-foreground">
          Goutam Computer Training Institute
        </span>
      </span>
    </Link>
  );
}
