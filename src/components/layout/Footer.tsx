import Link from "next/link";
import type { IconType } from "react-icons";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaXTwitter, FaGithub, FaLinkedinIn, FaFacebookF } from "react-icons/fa6";
import Logo from "./Logo";

const quick = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore Products" },
    { href: "/ai-recommend", label: "AI Product Finder" },
  { href: "/become-seller", label: "Become a Seller" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
    { href: "/compare", label: "Compare Products" },
];

const legal = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const socials: { icon: IconType; href: string; label: string }[] = [
  { icon: FaXTwitter, href: "https://x.com", label: "X" },
  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-900">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-muted">
            PixelMart is a multi-vendor marketplace where independent creators sell templates, UI kits,
            source code, graphics and e-books, and customers download them instantly and securely.
          </p>
          <div className="flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-line text-muted transition hover:border-lime-400 hover:text-lime-400"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h4>
          <ul className="space-y-3 text-sm text-muted">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-lime-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">Legal</h4>
          <ul className="space-y-3 text-sm text-muted">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-lime-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-brand-300" /> Chattogram, Bangladesh</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-brand-300" /> support@pixelmart.com</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-brand-300" /> +880 1700-000000</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-5 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} PixelMart. All rights reserved.
      </div>
    </footer>
  );
}