import Link from "next/link";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { navLinks } from "@/lib/data";
import { tagline } from "@/lib/utils";

const platformLinks = [
  { href: "/results", label: "Results" },
  { href: "/verify-certificate", label: "Certificate Verification" },
  { href: "/career-guidance", label: "Career Guidance" },
  { href: "/placement-assistance", label: "Placement Assistance" },
  { href: "/faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-card/70">
      <div className="section-shell grid gap-10 py-12 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">{tagline}</p>
          <div className="flex flex-wrap gap-2">
            {["ISO-ready workflows", "Digital certificates", "Supabase powered"].map((item) => (
              <span
                key={item}
                className="rounded-[8px] border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-normal">Explore</h2>
          <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-normal">Platform</h2>
          <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
            {platformLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-normal">Contact</h2>
          <div className="mt-4 grid gap-3 text-sm text-muted-foreground">
            <span className="flex items-start gap-2">
              <MapPin aria-hidden className="mt-0.5 size-4 text-primary" />
              Main Road, Ganjam, Odisha, India
            </span>
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-foreground">
              <Phone aria-hidden className="size-4 text-primary" />
              +91 98765 43210
            </a>
            <a href="mailto:admissions@gcti.edu.in" className="flex items-center gap-2 hover:text-foreground">
              <Mail aria-hidden className="size-4 text-primary" />
              admissions@gcti.edu.in
            </a>
            <a
              href="https://wa.me/919876543210"
              className="inline-flex w-fit items-center gap-2 rounded-[8px] bg-success px-4 py-2 text-sm font-bold text-white"
            >
              <Send aria-hidden className="size-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        Copyright 2026 GCTI. Built as an original institute management platform.
      </div>
    </footer>
  );
}
