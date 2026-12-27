import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import AiRecommender from "@/components/ai/AiRecommender";

export const metadata: Metadata = { title: "AI Product Finder" };

export default function AiRecommendPage() {
  return (
    <>
      <PageHero
        eyebrow="AI powered"
        title="AI Product Finder"
        subtitle="Describe what you are building and get recommendations from real marketplace products."
      />
      <div className="container-x py-12">
        <AiRecommender />
      </div>
    </>
  );
}