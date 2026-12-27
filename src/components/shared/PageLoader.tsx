export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-ink-600 border-t-brand-500" />
      <p className="text-sm tracking-widest text-soft">LOADING</p>
    </div>
  );
}