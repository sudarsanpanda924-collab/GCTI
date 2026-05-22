"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { resultRecords } from "@/lib/data";
import { inputClass } from "@/components/forms/form-styles";

export function ResultSearch() {
  const [roll, setRoll] = useState("");
  const [submitted, setSubmitted] = useState("");

  const result = resultRecords.find(
    (record) => record.roll.toLowerCase() === submitted.trim().toLowerCase(),
  );

  return (
    <div className="grid gap-6">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(roll);
        }}
        className="glass-panel grid gap-3 rounded-[8px] p-4 sm:grid-cols-[1fr_auto]"
      >
        <label>
          <span className="sr-only">Student roll number</span>
          <input
            className={inputClass}
            placeholder="Enter roll number, for example GCTI-2026-018"
            value={roll}
            onChange={(event) => setRoll(event.target.value)}
          />
        </label>
        <Button type="submit">
          <Search aria-hidden className="size-4" />
          Search
        </Button>
      </form>

      {submitted && (
        <div className="rounded-[8px] border border-border bg-card p-6">
          {result ? (
            <div className="grid gap-4 md:grid-cols-5">
              {Object.entries(result).map(([key, value]) => (
                <div key={key}>
                  <p className="text-xs font-black uppercase tracking-normal text-muted-foreground">{key}</p>
                  <p className="mt-1 font-black">{value}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="font-semibold text-muted-foreground">
              No result found for {submitted}. Check the roll number and try again.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
