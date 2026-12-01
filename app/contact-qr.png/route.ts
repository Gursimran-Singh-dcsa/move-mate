import QRCode from "qrcode";
import { buildVCard } from "@/utils/contactCard";

export const dynamic = "force-static";

/** Printable/downloadable QR image (1024px) that contains the contact card. */
export async function GET() {
  const png = await QRCode.toBuffer(buildVCard(), {
    type: "png",
    width: 1024,
    margin: 3,
    errorCorrectionLevel: "M",
    color: { dark: "#0B1F3A", light: "#FFFFFF" },
  });
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
