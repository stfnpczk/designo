import type { StaticImageData } from "next/image";

import facebookIcon from "@/assets/shared/desktop/icon-facebook.svg";
import youtubeIcon from "@/assets/shared/desktop/icon-youtube.svg";
import twitterIcon from "@/assets/shared/desktop/icon-twitter.svg";
import pinterestIcon from "@/assets/shared/desktop/icon-pinterest.svg";
import instagramIcon from "@/assets/shared/desktop/icon-instagram.svg";
import { ContactLinks } from "@/components/ContactLinks";
import { centralOffice } from "@/data/locations";
import { navigation } from "@/data/navigation";
import { NavLink } from "@/components/layout/NavLink";
import { socialLinks, type SocialPlatform } from "@/data/social";
import { Logo } from "@/components/ui/Logo";
import { MaskIcon } from "@/components/ui/MaskIcon";

const socialIcons: Record<SocialPlatform, StaticImageData> = {
  facebook: facebookIcon,
  youtube: youtubeIcon,
  twitter: twitterIcon,
  pinterest: pinterestIcon,
  instagram: instagramIcon,
};

export function Footer() {
  const { office, address, phone, tel, email } = centralOffice;

  return (
    <footer
      id="site-footer"
      className="bg-black py-16 text-white **:focus-visible:outline-white md:py-20 lg:py-18"
    >
      <div className="container-page">
        <div className="grid justify-items-center gap-y-8 md:grid-cols-[auto_1fr] md:items-center md:gap-y-10">
          <Logo tone="light" />
          <hr className="w-full border-white/10 md:col-span-2 md:row-start-2" />
          <nav aria-label="Footer" className="md:col-start-2 md:row-start-1 md:justify-self-end">
            <ul className="flex flex-col items-center gap-8 md:flex-row md:gap-10.5">
              {navigation.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} className="nav-underline block text-nav uppercase">
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center gap-10 text-center md:mt-8 md:grid md:grid-cols-[13.9375rem_13.9375rem_1fr] md:items-end md:gap-x-2.5 md:text-left lg:grid-cols-[21.875rem_21.875rem_1fr] lg:gap-x-7.5">
          <address className="text-white/50 not-italic">
            <span className="block font-bold">{office}</span>
            {address[0]}
            <br />
            {address[1]}
          </address>

          <address className="text-white/50 not-italic md:font-bold">
            <span className="block font-bold">Contact Us (Central Office)</span>
            <ContactLinks phone={phone} tel={tel} email={email} />
          </address>

          <ul className="flex gap-4 md:justify-self-end">
            {socialLinks.map(({ platform, label, href }) => (
              <li key={platform}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Designo on ${label} (opens in a new tab)`}
                  className="block text-peach transition-colors duration-200 hover:text-light-peach focus-visible:text-light-peach"
                >
                  <MaskIcon icon={socialIcons[platform]} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
