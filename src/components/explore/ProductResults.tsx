import Link from "next/link";
import ProductCard from "@/components/shared/ProductCard";
import EmptyState from "@/components/shared/EmptyState";
import Pagination from "./Pagination";
import { getJSON } from "@/lib/api";
import { PAGE_SIZE, toQueryString, type ExploreParams } from "@/lib/explore";
import type { ProductListResponse } from "@/types";

export default async function ProductResults({ params }: { params: ExploreParams }) {
  const query = toQueryString(params, { limit: String(PAGE_SIZE) });
  const data = await getJSON<ProductListResponse>(`/api/products?${query}`, null, 0);

  if (!data) {
    return (
      <EmptyState
        title="Could not load products"
        message="Something went wrong while contacting the server. Please try again in a moment."
      />
    );
  }

  if (data.products.length === 0) {
    return (
      <div className="space-y-5">
        <EmptyState
          title="No products match your search"
          message="Try a different keyword or remove some filters."
        />
        <div className="text-center">
          <Link href="/explore" className="btn-ghost">Reset filters</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="mb-5 text-sm text-soft">
        Showing <span className="font-semibold text-white">{data.products.length}</span> of{" "}
        <span className="font-semibold text-white">{data.total}</span> products
      </p>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {data.products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
      <Pagination page={data.page} totalPages={data.totalPages} params={params} />
    </>
  );
}