interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-ink-900/60">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="container-x relative py-14 text-center">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="heading-xl mt-4">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-soft">{subtitle}</p>}
      </div>
    </div>
  );
}