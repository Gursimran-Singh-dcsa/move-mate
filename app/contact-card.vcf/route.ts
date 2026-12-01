import { buildVCard } from "@/utils/contactCard";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildVCard(), {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  });
}
