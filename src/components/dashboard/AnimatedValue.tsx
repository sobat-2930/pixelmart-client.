"use client";

import { useEffect, useState } from "react";
import { animate } from "motion/react";

interface Parsed {
  prefix: string;
  suffix: string;
  target: number;
  decimals: number;
}

function parseValue(value: string | number): Parsed | null {
  if (typeof value === "number") return { prefix: "", suffix: "", target: value, decimals: 0 };
  const match = /^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(value);
  if (!match) return null;
  const [, prefix, numeric, suffix] = match;
  const decimals = numeric.includes(".") ? numeric.split(".")[1].length : 0;
  return { prefix, suffix, target: Number(numeric.replace(/,/g, "")), decimals };
}

function format(latest: number, p: Parsed): string {
  const body = latest.toLocaleString("en-US", {
    minimumFractionDigits: p.decimals,
    maximumFractionDigits: p.decimals,
  });
  return `${p.prefix}${body}${p.suffix}`;
}

export default function AnimatedValue({ value }: { value: string | number }) {
  const [text, setText] = useState(() => {
    const parsed = parseValue(value);
    return parsed ? format(0, parsed) : String(value);
  });

  useEffect(() => {
    const parsed = parseValue(value);
    if (!parsed) return;
    const controls = animate(0, parsed.target, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (latest) => setText(format(latest, parsed)),
    });
    return () => controls.stop();
  }, [value]);

  return <>{text}</>;
}