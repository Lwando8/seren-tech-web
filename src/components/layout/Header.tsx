"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { NavPill } from "@/components/layout/NavPill";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:gap-6 sm:px-8 sm:py-3.5">
        <div className="relative z-10 shrink-0">
          <Logo priority />
        </div>

        {/* Desktop: floating glass pill centered between logo and actions */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-center md:flex">
          <div className="pointer-events-auto">
            <NavPill density="header" />
          </div>
        </div>

        <div className="relative z-10 flex shrink-0 items-center gap-2 sm:gap-3">
          <ModeToggle />
          <Link
            href="/seren-nudge/request-access"
            className="rounded-full bg-deep-teal px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-200 hover:bg-coral-hover hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 sm:px-5 sm:py-2.5"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
