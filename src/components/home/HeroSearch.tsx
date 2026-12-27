"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface HeroSearchProps {
  initialValue?: string;
  redirectTo?: string;
}

export default function HeroSearch({ initialValue = "", redirectTo = "/explore" }: HeroSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialValue);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `${redirectTo}?search=${encodeURIComponent(q)}` : redirectTo);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-2 rounded-2xl border border-line bg-ink-800/80 p-2 shadow-[0_20px_60px_-20px_rgba(124,92,255,0.5)] backdrop-blur focus-within:border-brand-500"
    >
      <Search size={20} className="ml-3 shrink-0 text-muted" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search templates, UI kits, creators, Figma, React..."
        className="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-white outline-none placeholder:text-muted"
        aria-label="Search products"
      />
      <button type="submit" className="btn-lime shrink-0">Search</button>
    </form>
  );
}