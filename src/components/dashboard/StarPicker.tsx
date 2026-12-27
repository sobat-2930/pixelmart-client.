import { Star } from "lucide-react";

interface StarPickerProps {
  value: number;
  onChange: (value: number) => void;
}

export default function StarPicker({ value, onChange }: StarPickerProps) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => onChange(n)} aria-label={`${n} stars`} className="cursor-pointer">
          <Star size={28} className={n <= value ? "fill-lime-400 text-lime-400" : "text-ink-600"} />
        </button>
      ))}
    </div>
  );
}