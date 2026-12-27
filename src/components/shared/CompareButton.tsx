"use client";

import type { MouseEvent } from "react";
import { Check, Scale } from "lucide-react";
import { useCompare, type CompareItem } from "@/hooks/useCompare";

interface CompareButtonProps {
  item: CompareItem;
  variant?: "icon" | "labeled";
}

export default function CompareButton({ item, variant = "icon" }: CompareButtonProps) {
  const { has, toggle } = useCompare();
  const active = has(item._id);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(item);
  };

  if (variant === "labeled") {
    return (
      <button type="button" onClick={handleClick} aria-pressed={active} className="btn-ghost">
        {active ? <Check size={16} className="text-lime-400" /> : <Scale size={16} />}
        {active ? "Added to compare" : "Compare"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? "Remove from compare" : "Add to compare"}
      className={`grid h-9 w-9 cursor-pointer place-items-center rounded-full backdrop-blur transition hover:scale-110 ${
        active ? "bg-lime-400 text-ink-950" : "bg-ink-950/80 text-white hover:bg-ink-950"
      }`}
    >
      {active ? <Check size={16} /> : <Scale size={16} />}
    </button>
  );
}