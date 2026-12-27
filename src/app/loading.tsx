export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ink-950">
      <div className="relative h-16 w-16">
        <span className="absolute inset-0 animate-ping rounded-2xl bg-brand-500/30" />
        <span className="absolute inset-0 grid place-items-center rounded-2xl bg-brand-500 font-display text-2xl font-bold text-white">
          P
        </span>
      </div>
      <p className="text-sm tracking-widest text-muted">LOADING PIXELMART</p>
    </div>
  );
}