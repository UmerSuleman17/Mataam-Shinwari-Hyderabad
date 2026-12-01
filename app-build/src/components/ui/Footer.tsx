import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/#story" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit Us", href: "/#visit" },
];

const footerLink = "inline-flex min-h-9 items-center text-sm text-warm-white/75 underline-offset-4 hover:text-warm-white hover:underline";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-warm-white">
      <div className="site-shell grid grid-cols-2 gap-x-5 gap-y-7 py-10 sm:gap-x-8 sm:py-12 lg:grid-cols-[1.45fr_1fr_1.3fr_0.7fr]">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt=""
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-full"
            />
            <div>
              <p className="font-playfair text-lg">{restaurantInfo.name}</p>
              <p className="w-fit font-gulzar text-base leading-[1.45] text-flame-light" lang="ur" dir="rtl">
                {restaurantInfo.urduName}
              </p>
            </div>
          </div>
          <p className="mt-3 font-cormorant text-xl text-warm-white/75 italic">
            {restaurantInfo.taglineEnglish}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="mb-2 font-manrope text-xs font-bold tracking-widest text-flame-light uppercase">Navigation</h2>
          <ul>
            {footerLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={footerLink}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 font-manrope text-xs font-bold tracking-widest text-flame-light uppercase">Contact</h2>
          <a href={`tel:${restaurantInfo.phone.replace(/[^0-9+]/g, "")}`} className={`${footerLink} gap-2`}>
            <Phone aria-hidden="true" size={16} className="shrink-0" />
            {restaurantInfo.phone}
          </a>
          <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-warm-white/75">
            <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
            <span>{restaurantInfo.address}</span>
          </p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h2 className="mb-2 font-manrope text-xs font-bold tracking-widest text-flame-light uppercase">Social</h2>
          <div className="flex flex-wrap gap-x-5 lg:flex-col">
            <a href={restaurantInfo.social.instagram} target="_blank" rel="noopener noreferrer" className={footerLink}>Instagram</a>
            <a href={restaurantInfo.social.facebook} target="_blank" rel="noopener noreferrer" className={footerLink}>Facebook</a>
          </div>
        </div>
      </div>

      <div className="border-t border-warm-white/15">
        <div className="site-shell flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
          <p className="font-gulzar text-base leading-[1.45] text-warm-white/75" lang="ur" dir="rtl">
            {restaurantInfo.taglineUrdu}
          </p>
          <p className="text-xs leading-relaxed text-warm-white/70">
            © 2026 Mataam Shinwari. All Rights Reserved by Wisdom Tech.
          </p>
        </div>
      </div>
    </footer>
  );
}
