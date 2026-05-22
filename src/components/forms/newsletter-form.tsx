"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { inputClass } from "./form-styles";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setDone(Boolean(email));
      }}
      className="grid gap-3 sm:grid-cols-[1fr_auto]"
    >
      <label>
        <span className="sr-only">Email for newsletter</span>
        <input
          className={inputClass}
          type="email"
          required
          placeholder="Get admission updates by email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>
      <Button type="submit">
        <Send aria-hidden className="size-4" />
        Subscribe
      </Button>
      {done && <p className="text-sm font-semibold text-success sm:col-span-2">Subscription saved in demo mode.</p>}
    </form>
  );
}
