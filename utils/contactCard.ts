import { BUSINESS } from "@/utils/business";
import { SITE_URL } from "@/utils/seoBlogs";

// vCard 3.0 text escaping: backslash, comma, semicolon, newline.
const esc = (v: string) =>
  v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\;");

/**
 * The business contact card. Used both as the downloadable /contact-card.vcf
 * and as the text inside the QR code, so scanning it offers "Add contact"
 * straight from the phone camera, with no internet needed. Keep it short:
 * every extra field makes the QR code denser and harder to scan.
 */
export function buildVCard() {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${esc(BUSINESS.name)};;;;`,
    `FN:${esc(BUSINESS.name)}`,
    `ORG:${esc(BUSINESS.name)}`,
    "X-ABShowAs:COMPANY", // iPhone: show as a business, not a person
    `TEL;TYPE=WORK,VOICE:${BUSINESS.phone}`,
    `EMAIL;TYPE=WORK:${BUSINESS.email}`,
    // Always the real domain, never the local /move-mate dev base path.
    `URL:${SITE_URL}/`,
    `ADR;TYPE=WORK:;;${esc(BUSINESS.street)};${esc(BUSINESS.locality)};${esc(BUSINESS.region)};${BUSINESS.postalCode};New Zealand`,
    "END:VCARD",
    "",
  ].join("\r\n");
}
