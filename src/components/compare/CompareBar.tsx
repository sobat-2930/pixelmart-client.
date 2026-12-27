"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Scale, X } from "lucide-react";
import { MAX_COMPARE, useCompare } from "@/hooks/useCompare";

export default function CompareBar() {
  const pathname = usePathname();
  const { items, remove, clear } = useCompare();
  const show = items.length > 0 && pathname !== "/compare";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="fixed inset-x-0 bottom-4 z-40 px-4"
        >
          <div className="card mx-auto flex max-w-3xl flex-wrap items-center gap-4 p-3 shadow-[0_20px_60px_-15px_rgba(124,92,255,0.7)]">
            <div className="flex items-center gap-2 pl-1 text-sm font-semibold text-white">
              <Scale size={18} className="text-lime-400" />
              Compare ({items.length}/{MAX_COMPARE})
            </div>

            <div className="flex flex-1 items-center gap-2">
              {items.map((item) => (
                <div key={item._id} className="group relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.thumbnail}
                    alt={item.name}
                    title={item.name}
                    className="h-11 w-14 rounded-lg border border-line object-cover"
                  />
                  <button
                    onClick={() => remove(item._id)}
                    aria-label={`Remove ${item.name}`}
                    className="absolute -right-1.5 -top-1.5 grid h-5 w-5 cursor-pointer place-items-center rounded-full bg-red-500 text-white"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button onClick={clear} className="cursor-pointer text-xs font-semibold text-soft hover:text-white">
                Clear
              </button>
              {items.length >= 2 ? (
                <Link href="/compare" className="btn-lime !px-4 !py-2 text-xs">Compare now</Link>
              ) : (
                <span className="rounded-xl border border-line px-3 py-2 text-xs text-soft">Add one more</span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}