import QRCode from "qrcode";
import sharp from "sharp";
import { buildVCard } from "@/utils/contactCard";

export const dynamic = "force-static";

/**
 * 1200x630 share-preview image (Facebook, WhatsApp, X, LinkedIn) showing the
 * contact QR code, centred on white so it stays scannable. Built from the same
 * vCard as the page, so it can never go out of date.
 */
export async function GET() {
  const qr = await QRCode.toBuffer(buildVCard(), {
    type: "png",
    width: 570,
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#0B1F3A", light: "#FFFFFF" },
  });
  const png = await sharp({
    create: { width: 1200, height: 630, channels: 3, background: "#FFFFFF" },
  })
    .composite([{ input: qr, gravity: "centre" }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}
