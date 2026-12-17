"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { bottomNavIcons } from "@/lib/nav-icons";
import { navLinks, isNavActive } from "@/lib/site";
import { cn } from "@/lib/utils";

type NavPillProps = {
  /** Visually denser for the sticky header; roomier for the mobile dock */
  density?: "header" | "dock";
  className?: string;
};

/**
 * Distinctive glass pill with icons + labels (active teal underline).
 * Used in the desktop header and the mobile floating bottom dock.
 */
export function NavPill({ density = "header", className }: NavPillProps) {
  const pathname = usePathname();
  const compact = density === "header";

  return (
    <nav
      className={cn(
        "flex items-center rounded-full border border-white/10 bg-ink/90 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl",
        compact ? "gap-0.5 px-1.5 py-1" : "gap-0.5 px-1.5 py-1.5 sm:gap-1 sm:px-2",
        className,
      )}
      aria-label="Primary navigation"
    >
      {navLinks.map((link) => {
        const active = isNavActive(pathname, link.href, link.exact);
        const Icon = bottomNavIcons[link.href];

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group relative flex flex-col items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-teal focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
              compact
                ? "min-w-[3.5rem] px-2.5 py-1.5 lg:min-w-[4.25rem] lg:px-3"
                : "min-w-[3.25rem] px-2.5 py-2 sm:min-w-[4.5rem] sm:px-3.5",
              active
                ? "bg-white/12 text-white"
                : "text-white/55 hover:bg-white/6 hover:text-white/90",
            )}
          >
            {Icon && (
              <Icon
                className={cn(
                  compact ? "h-4 w-4 lg:h-[1.125rem] lg:w-[1.125rem]" : "h-[1.125rem] w-[1.125rem] sm:h-5 sm:w-5",
                  active ? "text-accent-teal" : "text-current",
                )}
              />
            )}
            <span
              className={cn(
                "font-medium leading-none tracking-wide",
                compact
                  ? "mt-0.5 text-[0.625rem] lg:text-[0.6875rem]"
                  : "mt-0.5 text-[0.625rem] sm:text-[0.6875rem]",
              )}
            >
              {link.label}
            </span>
            {active && (
              <span
                className="absolute -bottom-0.5 h-0.5 w-4 rounded-full bg-accent-teal"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
