import { Star } from "lucide-react";

interface StarsProps {
  rating?: number;
  size?: number;
}

export default function Stars({ rating = 0, size = 14 }: StarsProps) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= rounded ? "fill-lime-400 text-lime-400" : "text-ink-600"}
        />
      ))}
    </div>
  );
}