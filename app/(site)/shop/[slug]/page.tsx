import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaClock, FaStar } from "react-icons/fa";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import {
  defaultPlantAttributes,
  discountPercent,
  formatPKR,
  parseAttributes,
  parseImages,
} from "@/lib/format";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { DeliveryTracker } from "@/components/shop/DeliveryTracker";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
  if (!product || !product.published) notFound();

  const images = parseImages(product.images);
  const attributes = parseAttributes(product.attributes);
  const rows =
    attributes.length > 0 ? attributes : defaultPlantAttributes;
  const off = discountPercent(product.price, product.compareAtPrice);
  const guarantee =
    product.guaranteeText ||
    "6-Day Damage Replacement Guarantee — Damaged or lifeless? We'll replace it for free!";

  return (
    <div className="bg-background pb-16 pt-24 md:pt-28">
      <Container className="max-w-5xl">
        <nav className="mb-5 text-xs text-muted">
          <Link href="/" className="hover:text-secondary">
            Home
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/shop" className="hover:text-secondary">
            Plants
          </Link>
          <span className="mx-1.5">/</span>
          <Link
            href={`/shop?category=${product.category.slug}`}
            className="hover:text-secondary"
          >
            {product.category.name}
          </Link>
          <span className="mx-1.5">/</span>
          <span className="text-primary">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#f3f6f2] sm:aspect-[4/5]">
            {images[0] ? (
              <Image
                src={images[0]}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            ) : null}
          </div>

          <div>
            <div className="flex flex-wrap items-end gap-3">
              <p className="text-3xl font-bold text-secondary md:text-4xl">
                {formatPKR(product.price)}
              </p>
              {product.compareAtPrice &&
              product.compareAtPrice > product.price ? (
                <p className="pb-1 text-sm text-muted line-through">
                  {formatPKR(product.compareAtPrice)}
                </p>
              ) : null}
              {off > 0 ? (
                <span className="mb-1 rounded-md bg-secondary/10 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-secondary">
                  Upto {off}% off
                </span>
              ) : null}
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-snug text-[#1a1f1c] md:text-3xl">
              {product.name}
            </h1>

            {(product.ratingCount ?? 0) > 0 ? (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                <FaStar className="size-3.5 text-accent" />
                {product.ratingAvg.toFixed(1)} ({product.ratingCount} reviews)
              </p>
            ) : null}

            <p className="mt-4 text-sm leading-relaxed text-muted md:text-[15px]">
              {product.description}
            </p>

            <p className="mt-3 text-xs text-muted">
              {product.stock > 0
                ? `${product.stock} in stock — ready to ship`
                : "Currently out of stock"}
            </p>

            <div className="mt-6">
              <AddToCartButton
                product={{
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                  image: images[0],
                  slug: product.slug,
                  stock: product.stock,
                }}
              />
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#e8dfd0] bg-[#f7f1e6] px-4 py-3.5">
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                <FaClock className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-primary">
                  {guarantee.split("—")[0]?.trim() || guarantee}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  {guarantee.includes("—")
                    ? guarantee.split("—").slice(1).join("—").trim()
                    : "Damaged or lifeless plants are replaced free of charge."}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          <DeliveryTracker />

          <div className="overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-primary/[0.04]">
                <tr>
                  <th className="px-4 py-3 font-semibold text-primary">
                    Attribute
                  </th>
                  <th className="px-4 py-3 font-semibold text-primary">
                    Details
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr
                    key={`${row.label}-${i}`}
                    className={i % 2 === 0 ? "bg-background" : "bg-primary/[0.02]"}
                  >
                    <td className="border-t border-border px-4 py-3 font-medium text-secondary">
                      {row.label}
                    </td>
                    <td className="border-t border-border px-4 py-3 font-semibold text-primary">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </div>
  );
}
