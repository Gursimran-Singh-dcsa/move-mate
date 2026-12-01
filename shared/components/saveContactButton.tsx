"use client";

import { triggerEvent } from "@/utils/gtm";

/** Plain anchor (not next/link) so the browser handles the .vcf download itself. */
export function SaveContactButton({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      onClick={() => triggerEvent("contact_save_click", { position: "save_contact_page" })}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-7 py-3 text-base font-bold text-white transition hover:opacity-90 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM19 8v6M22 11h-6" />
      </svg>
      Save contact
    </a>
  );
}
