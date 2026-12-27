"use client";

import { useState } from "react";

export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : [""];

  return (
    <div className="space-y-4">
      <div className="card aspect-[16/10] overflow-hidden bg-ink-700">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={list[active]} alt={name} className="h-full w-full object-cover" />
      </div>
      {list.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {list.map((src, i) => (
            <button
              key={`${src}-${i}`}
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              className={`aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                i === active ? "border-brand-500" : "border-line opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}