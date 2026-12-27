"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  LayoutTemplate,
  Component,
  Code2,
  Palette,
  BookOpen,
  Presentation,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import HeroSearch from "./HeroSearch";

interface AssetCard {
  icon: LucideIcon;
  title: string;
  count: string;
  color: string;
  pos: string;
  rotate: number;
  delay: number;
}

const assets: AssetCard[] = [
  { icon: LayoutTemplate, title: "Website Templates", count: "1.2k+", color: "from-brand-500 to-brand-300", pos: "left-0 top-6", rotate: -6, delay: 0 },
  { icon: Component, title: "UI Kits", count: "860+", color: "from-lime-400 to-emerald-300", pos: "right-0 top-0", rotate: 5, delay: 0.4 },
  { icon: Code2, title: "Source Code", count: "540+", color: "from-sky-400 to-brand-400", pos: "left-10 top-[200px]", rotate: 4, delay: 0.8 },
  { icon: Palette, title: "Illustrations", count: "2.1k+", color: "from-pink-400 to-brand-400", pos: "right-6 top-[190px]", rotate: -5, delay: 1.2 },
  { icon: BookOpen, title: "E-books", count: "320+", color: "from-amber-300 to-pink-400", pos: "left-2 top-[380px]", rotate: -3, delay: 1.6 },
  { icon: Presentation, title: "Slide Decks", count: "410+", color: "from-brand-400 to-lime-400", pos: "right-0 top-[370px]", rotate: 6, delay: 2 },
];

const chips = ["React", "Figma", "Next.js", "Dashboard", "E-book"];
const marqueeItems = ["Templates", "UI Kits", "Source Code", "Graphics", "Illustrations", "E-books", "Presentations", "Icons"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-500/20 blur-[120px]" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-lime-400/10 blur-[120px]" />

      <div className="container-x relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow"
          >
            <Zap size={12} /> Digital marketplace for creators
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl"
          >
            Discover <span className="text-lime-400">pixel-perfect</span> assets made by creators.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Templates, UI kits, source code, illustrations and e-books. Buy once, download instantly and
            build faster with work from independent makers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 max-w-xl"
          >
            <HeroSearch />
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
              <span>Popular:</span>
              {chips.map((c) => (
                <Link
                  key={c}
                  href={`/explore?search=${encodeURIComponent(c)}`}
                  className="rounded-full border border-line px-3 py-1 transition hover:border-lime-400 hover:text-lime-400"
                >
                  {c}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link href="/explore" className="btn-primary">
              Explore Products <ArrowRight size={16} />
            </Link>
            <span className="flex items-center gap-2 text-sm text-muted">
              <ShieldCheck size={18} className="text-lime-400" /> Secure checkout &amp; instant download
            </span>
          </motion.div>
        </div>

        <div className="relative mx-auto hidden h-[520px] w-full max-w-md lg:block">
          {assets.map(({ icon: Icon, title, count, color, pos, rotate, delay }) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
              transition={{
                opacity: { delay: delay / 4 },
                scale: { delay: delay / 4 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
              }}
              style={{ rotate }}
              className={`card absolute w-[200px] p-4 shadow-2xl ${pos}`}
            >
              <div className={`mb-3 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${color} text-ink-950`}>
                <Icon size={22} />
              </div>
              <p className="font-display text-base font-semibold text-white">{title}</p>
              <p className="text-xs text-muted">{count} assets</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative border-y border-line bg-ink-900/70 py-4">
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.25em] text-muted">
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-10">
                {marqueeItems.map((t) => (
                  <span key={`${i}-${t}`} className="flex items-center gap-10">
                    {t} <span className="text-lime-400">&#10022;</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}