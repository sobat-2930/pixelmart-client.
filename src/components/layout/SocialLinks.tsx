"use client";

import toast from "react-hot-toast";
import type { IconType } from "react-icons";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

interface Social {
  icon: IconType;
  label: string;
  href: string;
}

// Put a real profile URL in href to open it in a new tab.
// While href is empty the icon stays on the page and only shows a short notice.
const socials: Social[] = [
  { icon: FaXTwitter, label: "X", href: "" },
  { icon: FaGithub, label: "GitHub", href: "" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "" },
  { icon: FaFacebookF, label: "Facebook", href: "" },
];

const style =
  "grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-line text-soft transition hover:-translate-y-0.5 hover:border-lime-400 hover:text-lime-400";

export default function SocialLinks() {
  return (
    <div className="flex gap-2">
      {socials.map(({ icon: Icon, label, href }) =>
        href ? (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className={style}>
            <Icon size={16} />
          </a>
        ) : (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => toast(`PixelMart's ${label} page is coming soon`)}
            className={style}
          >
            <Icon size={16} />
          </button>
        ),
      )}
    </div>
  );
}