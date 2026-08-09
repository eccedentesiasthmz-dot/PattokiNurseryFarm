"use client";

import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import { useCart } from "@/components/providers/CartProvider";
import { discountPercent, formatPKR, parseImages } from "@/lib/format";

type ProductCardProps = {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    compareAtPrice?: number | null;
    stock: number;
    images: string;
    ratingAvg?: number | null;
    ratingCount?: number | null;
    category?: { name: string } | null;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const image = parseImages(product.images)[0];
  const off = discountPercent(product.price, product.compareAtPrice);
  const ratingCount = product.ratingCount ?? 0;
  const ratingAvg = product.ratingAvg ?? 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-background shadow-[0_4px_20px_rgba(14,59,46,0.06)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(14,59,46,0.12)]">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-[#f3f6f2]"
      >
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">
            No image
          </div>
        )}
        {off > 0 ? (
          <span className="absolute left-2.5 top-2.5 rounded-md bg-[#e11d48] px-2 py-0.5 text-[11px] font-semibold text-white shadow-sm">
            -{off}%
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[2.6rem] text-[15px] font-semibold leading-snug text-[#1a1f1c] transition group-hover:text-secondary">
            {product.name}
          </h3>
        </Link>
        {ratingCount > 0 ? (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
            <FaStar className="size-3 text-accent" />
            <span>{ratingAvg.toFixed(1)}</span>
            <span>({ratingCount})</span>
          </p>
        ) : (
          <p className="mt-1.5 flex items-center gap-1 text-xs text-muted">
            <FaStar className="size-3 text-accent/70" />
            <span>New</span>
          </p>
        )}
        <div className="mt-auto pt-3">
          {product.compareAtPrice && product.compareAtPrice > product.price ? (
            <p className="text-xs text-muted line-through">
              {formatPKR(product.compareAtPrice)}
            </p>
          ) : null}
          <p className="text-base font-bold text-secondary">
            {formatPKR(product.price)}
          </p>
          <button
            type="button"
            disabled={product.stock < 1}
            onClick={() =>
              addItem({
                productId: product.id,
                name: product.name,
                price: product.price,
                image,
                slug: product.slug,
              })
            }
            className="mt-3 h-10 w-full rounded-xl bg-primary text-sm font-medium text-background transition hover:bg-primary-soft disabled:opacity-50"
          >
            {product.stock < 1 ? "Out of stock" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
