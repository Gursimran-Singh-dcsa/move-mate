import type { Metadata } from "next";
import QRCode from "qrcode";
import { CallUsButton } from "@/shared/components/callUsButton";
import { SaveContactButton } from "@/shared/components/saveContactButton";
import { BUSINESS } from "@/utils/business";
import { buildVCard } from "@/utils/contactCard";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const shareTitle = "Save Move Mate Relocations NZ to your phone";
const shareDescription =
  "Scan the QR code with your phone camera to save our contact details in one tap.";
const shareImage = {
  url: `${bp}/contact-qr-share.png`,
  width: 1200,
  height: 630,
  alt: "QR code to save Move Mate Relocations NZ to your phone contacts",
  type: "image/png",
};

export const metadata: Metadata = {
  title: "Save Our Contact",
  description:
    "Scan the QR code with your phone camera to save Move Mate Relocations NZ to your contacts.",
  alternates: { canonical: "/save-contact/" },
  // A utility page for flyers and business cards, not something to rank.
  robots: { index: false, follow: true },
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: "/save-contact/",
    siteName: "Move Mate Relocations NZ",
    type: "website",
    locale: "en_NZ",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
};

export default async function SaveContactPage() {
  // Generated at build time. The QR holds the whole vCard, so scanning needs no internet.
  const svg = await QRCode.toString(buildVCard(), {
    type: "svg",
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#0B1F3A", light: "#FFFFFF" },
  });

  return (
    <main className="bg-gray-50 px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-primary">Move Mate Relocations NZ</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-midnight-blue sm:text-4xl">
          Save our contact
        </h1>
        <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
          Scan the code with your phone camera and tap <strong>Add contact</strong>.
          Works on iPhone and Android.
        </p>

        <div className="mx-auto mt-8 w-full max-w-[320px] rounded-3xl bg-white p-4 shadow-md ring-1 ring-black/5">
          <div
            role="img"
            aria-label={`QR code containing the contact details for ${BUSINESS.name}`}
            className="[&_svg]:block [&_svg]:h-auto [&_svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <SaveContactButton href={`${bp}/contact-card.vcf`} />
          <CallUsButton position="save-contact-page" variant="outline" />
        </div>

        <p className="mt-3 text-xs text-gray-500">
          On your phone already? Tap <strong>Save contact</strong> instead.
        </p>

        <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <h2 className="text-sm font-bold text-midnight-blue">iPhone</h2>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Open <strong>Camera</strong>, point it at the code, tap the yellow
              banner, then <strong>Add Contact</strong>.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
            <h2 className="text-sm font-bold text-midnight-blue">Android</h2>
            <p className="mt-1 text-sm leading-6 text-gray-600">
              Open <strong>Camera</strong> (or Google Lens), point it at the
              code, then tap <strong>Add contact</strong>.
            </p>
          </div>
        </div>

        <p className="mt-8 text-sm">
          <a href={`${bp}/contact-qr.png`} download="move-mate-contact-qr.png" className="font-semibold text-primary hover:underline">
            Download the QR code as an image
          </a>{" "}
          <span className="text-gray-400">(for flyers, cards and signs)</span>
        </p>
      </div>
    </main>
  );
}
