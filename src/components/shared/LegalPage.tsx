import PageHero from "./PageHero";

interface LegalPageProps {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export default function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} subtitle={`Last updated: ${updated}`} />
      <div className="container-x max-w-3xl space-y-8 py-14">
        {sections.map((s, i) => (
          <section key={s.heading}>
            <h2 className="font-display text-xl font-semibold text-white">
              {i + 1}. {s.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-soft">{s.body}</p>
          </section>
        ))}
      </div>
    </>
  );
}