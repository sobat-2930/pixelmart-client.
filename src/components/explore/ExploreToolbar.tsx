"use client";

import { useState, type FormEvent } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import FilterPanel from "./FilterPanel";
import { useQueryUpdater } from "@/hooks/useQueryUpdater";
import { SORT_OPTIONS, type ExploreParams } from "@/lib/explore";
import type { Category } from "@/types";

interface ExploreToolbarProps {
  categories: Category[];
  current: ExploreParams;
}

export default function ExploreToolbar({ categories, current }: ExploreToolbarProps) {
  const { update } = useQueryUpdater(current);
  const [search, setSearch] = useState(current.search ?? "");
  const [sheetOpen, setSheetOpen] = useState(false);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    update({ search: search.trim() || undefined });
  };

  return (
    <div className="mb-8 flex flex-col gap-3 sm:flex-row">
      <form
        onSubmit={handleSearch}
        className="flex flex-1 items-center gap-2 rounded-xl border border-line bg-ink-800/80 p-1.5 focus-within:border-brand-500"
      >
        <Search size={18} className="ml-3 shrink-0 text-soft" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, description or tag"
          aria-label="Search products"
          className="h-9 border-0 bg-transparent shadow-none focus-visible:ring-0"
        />
        <button type="submit" className="btn-lime shrink-0 !py-2">Search</button>
      </form>

      <div className="flex gap-3">
        <Select value={current.sort ?? "recent"} onValueChange={(v) => update({ sort: v })}>
          <SelectTrigger className="h-12 w-full min-w-[190px] border-line bg-ink-800/80 sm:w-[210px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <button onClick={() => setSheetOpen(true)} className="btn-ghost !h-12 lg:hidden">
          <SlidersHorizontal size={16} /> Filters
        </button>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="left" className="w-[320px] overflow-y-auto border-line bg-ink-900 p-6">
          <SheetHeader className="p-0 pb-4">
            <SheetTitle className="font-display text-white">Refine results</SheetTitle>
          </SheetHeader>
          <FilterPanel categories={categories} current={current} />
        </SheetContent>
      </Sheet>
    </div>
  );
}