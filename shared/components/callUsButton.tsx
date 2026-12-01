import { PhoneLink } from "@/shared/components/phoneLink";
import { BUSINESS } from "@/utils/business";

type CallUsButtonProps = {
  /** Where the button sits; sent with the phone-click tracking event. */
  position: string;
  /** "light" = white pill (for dark backgrounds), "solid" = blue, "outline" = bordered. */
  variant?: "light" | "solid" | "outline";
  /** Show the number inside the button, not just "Call us". */
  showNumber?: boolean;
  className?: string;
};

const styles = {
  light: "bg-white text-primary hover:bg-gray-100",
  solid: "bg-primary text-white hover:opacity-90",
  outline: "border border-gray-300 bg-white text-midnight-blue hover:bg-gray-50",
} as const;

/** Tappable `tel:` button using the business number. */
export function CallUsButton({
  position,
  variant = "solid",
  showNumber = true,
  className = "",
}: CallUsButtonProps) {
  return (
    <PhoneLink
      href={`tel:${BUSINESS.phone}`}
      position={position}
      classNames={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition ${styles[variant]} ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
      <span>{showNumber ? `Call ${BUSINESS.phoneDisplay}` : "Call us"}</span>
    </PhoneLink>
  );
}
