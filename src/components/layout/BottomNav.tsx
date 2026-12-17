"use client";

import { NavPill } from "@/components/layout/NavPill";

/**
 * Mobile-only floating dock. Desktop uses the same pill in the header.
 */
export function BottomNav() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden"
      aria-hidden={false}
    >
      <div className="pointer-events-auto">
        <NavPill density="dock" />
      </div>
    </div>
  );
}
