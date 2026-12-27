import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import CompareContent from "@/components/compare/CompareContent";

export const metadata: Metadata = { title: "Compare Products" };

export default function ComparePage() {
  return (
    <>
      <PageHero
        eyebrow="Side by side"
        title="Compare Products"
        subtitle="Compare price, category, file details and ratings of up to three products."
      />
      <div className="container-x py-12">
        <CompareContent />
      </div>
    </>
  );
}