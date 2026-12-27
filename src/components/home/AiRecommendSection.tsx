import SectionHeading from "@/components/shared/SectionHeading";
import AiRecommender from "@/components/ai/AiRecommender";

export default function AiRecommendSection() {
  return (
    <section className="section container-x">
      <SectionHeading
        eyebrow="AI Product Finder"
        title="Tell us what you need, we will find it"
        subtitle="Describe your project in plain words and our AI will recommend the best matching products from the marketplace."
      />
      <AiRecommender />
    </section>
  );
}