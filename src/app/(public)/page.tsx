import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TrendingProducts from "@/components/home/TrendingProducts";
import AiRecommendSection from "@/components/home/AiRecommendSection";
import FeaturedCreators from "@/components/home/FeaturedCreators";
import WhyChoose from "@/components/home/WhyChoose";
import Reviews from "@/components/home/Reviews";
import HowItWorks from "@/components/home/HowItWorks";
import SellerCTA from "@/components/home/SellerCTA";
import { getJSON } from "@/lib/api";
import type {
  ProductListResponse,
  CreatorListResponse,
  ReviewListResponse,
} from "@/types";

export default async function HomePage() {
  const [featured, trending, creators, reviews] = await Promise.all([
    getJSON<ProductListResponse>("/api/products?limit=6&sort=recent"),
    getJSON<ProductListResponse>("/api/products/trending?limit=6"),
    getJSON<CreatorListResponse>("/api/creators/featured?limit=4"),
    getJSON<ReviewListResponse>("/api/reviews/latest?limit=4"),
  ]);

  return (
    <>
      <Hero />
      <FeaturedProducts products={featured?.products ?? []} />
      <TrendingProducts products={trending?.products ?? []} />
      <AiRecommendSection />
      <FeaturedCreators creators={creators?.creators ?? []} />
      <WhyChoose />
      <Reviews reviews={reviews?.reviews ?? []} />
      <HowItWorks />
      <SellerCTA />
    </>
  );
}