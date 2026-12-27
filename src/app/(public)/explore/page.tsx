import { Suspense } from "react";
import type { Metadata } from "next";
import ExploreToolbar from "@/components/explore/ExploreToolbar";
import FilterPanel from "@/components/explore/FilterPanel";
import ProductResults from "@/components/explore/ProductResults";
import ProductGridSkeleton from "@/components/explore/ProductGridSkeleton";
import { getJSON } from "@/lib/api";
import { normalizeParams } from "@/lib/explore";
import type { Category } from "@/types";

export const metadata: Metadata = { title: "Explore Products" };

interface ExplorePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = normalizeParams(await searchParams);
  const categoryData = await getJSON<{ categories: Category[] }>("/api/categories", null, 300);
  const categories = categoryData?.categories ?? [];
  const key = JSON.stringify(params);

  return (
    <section className="relative">
      <div className="border-b border-line bg-ink-900/60">
        <div className="container-x py-12">
          <span className="eyebrow">Marketplace</span>
          <h1 className="heading-lg mt-4">Explore Products</h1>
          <p className="mt-3 max-w-2xl text-soft">
            {params.search
              ? `Results for "${params.search}"`
              : "Browse approved templates, UI kits, source code, graphics and e-books from independent creators."}
          </p>
        </div>
      </div>

      <div className="container-x grid gap-8 py-10 lg:grid-cols-[270px_1fr]">
        <aside className="hidden lg:block">
          <div className="card sticky top-24 p-5">
            <FilterPanel key={key} categories={categories} current={params} />
          </div>
        </aside>

        <div>
          <ExploreToolbar key={key} categories={categories} current={params} />
          <Suspense key={key} fallback={<ProductGridSkeleton />}>
            <ProductResults params={params} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}