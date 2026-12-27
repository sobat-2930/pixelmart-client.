import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-300 font-display text-lg font-bold text-white shadow-[0_6px_20px_-6px_rgba(124,92,255,0.9)]">
        P
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-white">
        Pixel<span className="text-lime-400">Mart</span>
      </span>
    </Link>
  );
}