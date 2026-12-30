import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";

const quick = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore Products" },
  { href: "/become-seller", label: "Become a Seller" },
  { href: "/ai-recommend", label: "AI Product Finder" },
  { href: "/compare", label: "Compare Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-900">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm leading-relaxed text-soft">
            PixelMart is a multi-vendor marketplace where independent creators sell templates, UI kits,
            source code, graphics and e-books, and customers download them instantly and securely.
          </p>
          <SocialLinks />
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">Quick Links</h4>
          <ul className="space-y-3 text-sm text-soft">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-lime-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">Legal</h4>
          <ul className="space-y-3 text-sm text-soft">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-lime-400">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-soft">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-brand-300" /> Chattogram, Bangladesh</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-brand-300" /> support@pixelmart.com</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-brand-300" /> +880 1700-000000</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-5 text-center text-xs text-soft">
        &copy; {new Date().getFullYear()} PixelMart. All rights reserved.
      </div>
    </footer>
  );
}