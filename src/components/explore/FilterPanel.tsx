"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Star } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQueryUpdater } from "@/hooks/useQueryUpdater";
import { FILE_TYPES, type ExploreParams } from "@/lib/explore";
import type { Category } from "@/types";

interface FilterPanelProps {
  categories: Category[];
  current: ExploreParams;
}

const ratingOptions = [
  { label: "Any rating", value: undefined },
  { label: "4 & up", value: "4" },
  { label: "3 & up", value: "3" },
  { label: "2 & up", value: "2" },
];

export default function FilterPanel({ categories, current }: FilterPanelProps) {
  const { update, clearAll, isPending } = useQueryUpdater(current);
  const [minPrice, setMinPrice] = useState(current.minPrice ?? "");
  const [maxPrice, setMaxPrice] = useState(current.maxPrice ?? "");

  const applyPrice = () => {
    const min = minPrice === "" ? undefined : Number(minPrice);
    const max = maxPrice === "" ? undefined : Number(maxPrice);
    if ((min !== undefined && (Number.isNaN(min) || min < 0)) || (max !== undefined && (Number.isNaN(max) || max < 0))) {
      toast.error("Enter valid price values");
      return;
    }
    if (min !== undefined && max !== undefined && min > max) {
      toast.error("Minimum price cannot be greater than maximum price");
      return;
    }
    update({ minPrice: minPrice || undefined, maxPrice: maxPrice || undefined });
  };

  const hasFilters = Boolean(
    current.category || current.minPrice || current.maxPrice || current.rating || current.fileType || current.search,
  );

  return (
    <div className={`space-y-7 ${isPending ? "opacity-70" : ""}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Filters</h3>
        {hasFilters && (
          <button onClick={clearAll} className="cursor-pointer text-xs font-semibold text-lime-400 hover:underline">
            Clear all
          </button>
        )}
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-soft">Category</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update({ category: undefined })}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              !current.category ? "border-brand-500 bg-brand-500 text-white" : "border-line text-soft hover:text-white"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c._id}
              onClick={() => update({ category: c.name })}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                current.category === c.name
                  ? "border-brand-500 bg-brand-500 text-white"
                  : "border-line text-soft hover:text-white"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-soft">Price range ($)</p>
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <Label htmlFor="minPrice" className="sr-only">Minimum price</Label>
            <Input
              id="minPrice"
              type="number"
              min={0}
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="Min"
              className="h-10 border-line bg-ink-900"
            />
          </div>
          <span className="text-soft">-</span>
          <div className="flex-1">
            <Label htmlFor="maxPrice" className="sr-only">Maximum price</Label>
            <Input
              id="maxPrice"
              type="number"
              min={0}
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Max"
              className="h-10 border-line bg-ink-900"
            />
          </div>
        </div>
        <button onClick={applyPrice} className="btn-ghost mt-3 w-full !py-2 text-xs">
          Apply price
        </button>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-soft">Rating</p>
        <div className="space-y-2">
          {ratingOptions.map((opt) => {
            const active = current.rating === opt.value || (!current.rating && !opt.value);
            return (
              <button
                key={opt.label}
                onClick={() => update({ rating: opt.value })}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-sm transition ${
                  active ? "border-brand-500 bg-brand-500/10 text-white" : "border-line text-soft hover:text-white"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  {opt.value && <Star size={14} className="fill-lime-400 text-lime-400" />}
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-soft">File type</p>
        <Select
          value={current.fileType ?? "all"}
          onValueChange={(v) => update({ fileType: v === "all" ? undefined : v })}
        >
          <SelectTrigger className="h-10 w-full border-line bg-ink-900">
            <SelectValue placeholder="All file types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All file types</SelectItem>
            {FILE_TYPES.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}