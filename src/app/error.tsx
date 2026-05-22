"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="section-shell grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="max-w-lg rounded-[8px] border border-border bg-card p-8">
        <p className="text-sm font-black uppercase tracking-normal text-red-600">Something went wrong</p>
        <h1 className="mt-3 text-3xl font-black">The page could not load.</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{error.message}</p>
        <Button type="button" onClick={reset} className="mt-6">
          Try again
        </Button>
      </div>
    </div>
  );
}
