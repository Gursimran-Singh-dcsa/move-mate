import Image from "next/image";
import Link from "next/link";
import { PhoneLink } from "./phoneLink";
import { SocialLink } from "./socialLink";
import { TrackedLink } from "./trackedLink";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const Footer = () => {
  return (
    <div className="text-midnight-blue bg-white">
      {/* Header */}
      <div className="px-5 sm:px-8 lg:px-12 pt-8 pb-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <h2 className="text-primary font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              Planning to Relocate?
            </h2>
            <div className="mt-3 h-1 w-16 bg-primary rounded-full" />
          </div>
          <div className="flex flex-col xs:flex-row sm:flex-row gap-3">
            <Link
              href={`/get-a-quote`}
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-white transition-all hover:opacity-90 hover:shadow-md"
            >
              Get a Quote
            </Link>

            <Link
              href="/contact/"
              className="inline-flex items-center justify-center rounded-md border-2 border-primary px-5 py-2.5 text-sm font-bold text-primary transition-all "
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-12">
            {/* Logo */}
            <div className="lg:col-span-2 flex items-center justify-center lg:justify-start">
              <Image
                src={`${bp}/full_logo.jpeg`}
                alt="Move Mate Relocations NZ"
                width={400}
                height={400}
                loading="lazy"
                className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[400px] h-auto object-contain"
              />
            </div>

            {/* Services */}
            <div className="lg:col-span-1">
              <h3 className="font-extrabold text-lg sm:text-xl text-primary mb-5">
                Services We Offer
              </h3>

              <ul className="space-y-3.5">
                {[
                  "House Relocation",
                  "Office Relocation",
                  "Warehouse Relocation",
                  "Intercity Relocation",
                  "Single Item Movers",
                  "Furniture Removalists",
                ].map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 text-sm sm:text-base font-medium"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      ✓
                    </span>

                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-2">
              <h3 className="font-extrabold text-lg sm:text-xl text-primary mb-5">
                Contact Us
              </h3>

              <div className="space-y-4 text-sm sm:text-base font-medium">
                {/* Email */}
                <a
                  href="mailto:info@movematerelocations.co.nz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email"
                  className="flex items-start gap-3 hover:text-primary transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 mt-0.5"
                  >
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>

                  <span className="break-all sm:break-normal">
                    info@movematerelocations.co.nz
                  </span>
                </a>

                {/* Phone */}
                <PhoneLink
                  href="tel:+64278555700"
                  position="footer_phone_number"
                  classNames="flex items-center gap-3 hover:text-primary transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>

                  <span>+64 27 855 5700</span>
                </PhoneLink>

                {/* Address */}
                <a
                  className="flex items-start gap-3 cursor-pointer hover:text-primary transition-colors"
                  href="https://www.google.com/maps/place/10+Pa+Ariki+Road,+Te+Kauwhata+3710,+New+Zealand/@-37.4158242,175.1507177,17z/data=!3m1!4b1!4m6!3m5!1s0x6d6d4456a1b379fd:0x4ea83c543c9a2659!8m2!3d-37.4158242!4d175.1532926!16s%2Fg%2F11sv2vtq_t?entry=ttu&g_ep=EgoyMDI2MDgxMi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="10 Pa Ariki Road, Te Kauwhata 3710"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 mt-0.5"
                  >
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>

                  <span>10 Pa Ariki Road,Te Kauwhata 3710</span>
                </a>

                {/* Timing */}
                <div className="flex items-center gap-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l2 4" />
                  </svg>

                  <span>Everyday 8:00 AM - 8:00 PM</span>
                </div>

                {/* Social */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <SocialLink
                    href="https://www.facebook.com/profile.php?id=61593218276561"
                    ariaLabel="Facebook"
                    platform="facebook"
                    iconSrc={`${bp}/facebook.png`}
                    iconAlt="Facebook"
                    width={20}
                    height={20}
                  />

                  <SocialLink
                    href="https://www.instagram.com/movematerelocationsnz"
                    ariaLabel="Instagram"
                    platform="instagram"
                    iconSrc={`${bp}/instagram-optimized.svg`}
                    iconAlt="Instagram"
                    width={20}
                    height={20}
                  />

                  <SocialLink
                    href={`https://wa.me/64278555700?text=${encodeURIComponent("Hi Move Mate Relocations NZ, I would like to know more about your services.")}`}
                    ariaLabel="WhatsApp"
                    platform="whatsapp"
                    iconSrc={`${bp}/whatsapp.svg`}
                    iconAlt="WhatsApp"
                    width={20}
                    height={20}
                  />

                  <span className="hidden sm:block h-5 w-px bg-gray-300" />

                  <span className="text-primary text-sm italic">
                    Moving New Zealand with care.
                  </span>
                </div>

                {/* Save contact: the QR itself is the link (and is scannable) */}
                <div className="flex items-center gap-4 pt-1">
                  <TrackedLink
                    href="/save-contact/"
                    eventName="contact_qr_click"
                    eventData={{ position: "footer" }}
                    ariaLabel="Save Move Mate Relocations NZ to your phone contacts. Opens the QR code page."
                    className="block shrink-0 cursor-pointer rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm transition hover:shadow-md hover:ring-2 hover:ring-primary/40"
                  >
                    <Image
                      src={`${bp}/contact-qr.png`}
                      alt="QR code: scan to save Move Mate Relocations NZ to your phone contacts"
                      width={96}
                      height={96}
                      className="h-24 w-24"
                    />
                  </TrackedLink>
                  <div className="text-sm">
                    <TrackedLink
                      href="/save-contact/"
                      eventName="contact_qr_click"
                      eventData={{ position: "footer_text" }}
                      className="cursor-pointer font-extrabold text-primary hover:underline"
                    >
                      Save our contact
                    </TrackedLink>
                    <p className="mt-1 text-gray-600">
                      Tap the code to add us to your phone contacts.
                    </p>
                  </div>
                </div>

                {/* Legal */}
                <div className="pt-3 border-t border-gray-100 text-xs sm:text-sm text-gray-600">
                  <Link
                    href="/privacy-policy/"
                    className="text-primary hover:underline"
                  >
                    Privacy Policy
                  </Link>

                  <span className="mx-2">|</span>
                  <Link
                    href="/terms-and-conditions/"
                    className="text-primary hover:underline"
                  >
                    Terms & Conditions
                  </Link>
                  <span className="mx-2">|</span>
                  <span>NZBN-9429053867063</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-midnight-blue text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 text-center">
          <p className="text-xs sm:text-sm md:text-base text-white/90">
            © {new Date().getFullYear()} Move Mate Relocations NZ. All rights
            reserved. | Designed & Developed by{" "}
            <a
              href="https://gursimran.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold underline "
            >
              Gursimran Singh
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
