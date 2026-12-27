import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductCard from "@/components/shared/ProductCard";
import EmptyState from "@/components/shared/EmptyState";
import { getJSON } from "@/lib/api";
import type { Product, SellerProfile } from "@/types";

interface SellerPageProps {
  params: Promise<{ id: string }>;
}

type SellerResponse = { seller: SellerProfile; products: Product[] };

export async function generateMetadata({ params }: SellerPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getJSON<SellerResponse>(`/api/sellers/${id}`, null, 60);
  return { title: data ? data.seller.name : "Seller not found" };
}

export default async function SellerPage({ params }: SellerPageProps) {
  const { id } = await params;
  const data = await getJSON<SellerResponse>(`/api/sellers/${id}`, null, 60);
  if (!data) notFound();

  const { seller, products } = data;

  return (
    <>
      <div className="border-b border-line bg-ink-900/60">
        <div className="container-x flex flex-col items-center gap-5 py-12 text-center sm:flex-row sm:text-left">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={
              seller.image ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(seller.name)}&background=7c5cff&color=fff`
            }
            alt={seller.name}
            className="h-24 w-24 rounded-3xl border-2 border-brand-500/40 object-cover"
          />
          <div>
            <h1 className="heading-lg">{seller.name}</h1>
            <p className="mt-1 text-sm text-lime-400">{seller.productCount} published products</p>
            {seller.bio && <p className="mt-3 max-w-2xl text-soft">{seller.bio}</p>}
          </div>
        </div>
      </div>

      <section className="container-x py-12">
        {products.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        ) : (
          <EmptyState title="No products yet" message="This creator has not published any approved products." />
        )}
      </section>
    </>
  );
}