import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, FileType2, HardDrive, CalendarClock, Tag, ShieldCheck, Download } from "lucide-react";
import ProductGallery from "@/components/product/ProductGallery";
import PurchaseActions from "@/components/product/PurchaseActions";
import ReviewSection from "@/components/product/ReviewSection";
import Stars from "@/components/shared/Stars";
import { getJSON } from "@/lib/api";
import type { ProductDetail, ProductReview } from "@/types";
import WishlistButton from "@/components/shared/WishlistButton";
import CompareButton from "@/components/shared/CompareButton";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const data = await getJSON<{ product: ProductDetail }>(`/api/products/${id}`, null, 30);
  if (!data) return { title: "Product not found" };
  return { title: data.product.name, description: data.product.shortDescription };
}

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })
    : "N/A";

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { id } = await params;

  const [productData, reviewData] = await Promise.all([
    getJSON<{ product: ProductDetail }>(`/api/products/${id}`, null, 30),
    getJSON<{ reviews: ProductReview[] }>(`/api/products/${id}/reviews`, null, 0),
  ]);

  if (!productData) notFound();
  const product = productData.product;
  const reviews = reviewData?.reviews ?? [];

  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;
  const finalPrice = hasDiscount ? (product.discountPrice as number) : product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - finalPrice) / product.price) * 100)
    : 0;

  const meta = [
    { icon: FileType2, label: "File type", value: product.fileType ?? "N/A" },
    { icon: HardDrive, label: "File size", value: product.fileSize },
    { icon: CalendarClock, label: "Last updated", value: formatDate(product.updatedAt ?? product.createdAt) },
  ];

  return (
    <div className="container-x py-10">
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-soft">
        <Link href="/" className="hover:text-white">Home</Link>
        <ChevronRight size={14} />
        <Link href="/explore" className="hover:text-white">Explore</Link>
        <ChevronRight size={14} />
        <span className="truncate text-white">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <ProductGallery images={[product.thumbnail, ...(product.previewImages ?? [])]} name={product.name} />

        <div>
          <span className="eyebrow">{product.category}</span>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-soft">
            <span>
              by{" "}
              <Link href={`/sellers/${product.sellerId}`} className="font-semibold text-brand-300 hover:underline">
                {product.sellerName}
              </Link>
            </span>
            <span className="flex items-center gap-2">
              <Stars rating={product.rating} />
              {Number(product.rating).toFixed(1)} ({product.reviewCount} reviews)
            </span>
          </div>

          <p className="mt-5 leading-relaxed text-soft">{product.shortDescription}</p>

          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-4xl font-bold text-white">${finalPrice}</span>
            {hasDiscount && (
              <>
                <span className="pb-1 text-lg text-soft line-through">${product.price}</span>
                <span className="mb-1.5 rounded-full bg-lime-400 px-2.5 py-0.5 text-xs font-bold text-ink-950">
                  {discountPercent}% OFF
                </span>
              </>
            )}
          </div>

          <div className="mt-6">
            <PurchaseActions
              item={{
                productId: product._id,
                name: product.name,
                thumbnail: product.thumbnail,
                price: product.price,
                discountPrice: hasDiscount ? product.discountPrice : undefined,
                sellerName: product.sellerName,
              }}
            />
          </div>
                    <div className="mt-3 flex flex-wrap gap-3">
            <WishlistButton productId={product._id} variant="labeled" />
            <CompareButton
              item={{ _id: product._id, name: product.name, thumbnail: product.thumbnail }}
              variant="labeled"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-soft">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-lime-400" /> Secure payment</span>
            <span className="flex items-center gap-1.5"><Download size={14} className="text-lime-400" /> Instant download after purchase</span>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3">
            {meta.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card p-4">
                <Icon size={18} className="mb-2 text-brand-300" />
                <dt className="text-xs text-soft">{label}</dt>
                <dd className="mt-0.5 truncate text-sm font-semibold text-white">{value}</dd>
              </div>
            ))}
          </dl>

          {product.tags?.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <Tag size={15} className="text-soft" />
              {product.tags.map((t) => (
                <Link
                  key={t}
                  href={`/explore?search=${encodeURIComponent(t)}`}
                  className="rounded-full border border-line px-3 py-1 text-xs text-soft transition hover:border-lime-400 hover:text-lime-400"
                >
                  {t}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="heading-lg !text-2xl sm:!text-3xl">About this product</h2>
        <div className="card mt-5 whitespace-pre-line p-6 leading-relaxed text-soft">
          {product.description}
        </div>
      </section>

      <ReviewSection
        productId={product._id}
        initialReviews={reviews}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />
    </div>
  );
}