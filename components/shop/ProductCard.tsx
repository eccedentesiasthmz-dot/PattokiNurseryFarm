"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/components/providers/CartProvider";
import { formatPKR, parseImages } from "@/lib/format";

type ProductCardProps = {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    images: string;
    category?: { name: string } | null;
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const image = parseImages(product.images)[0];

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-background shadow-soft transition duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift">
      <Link
        href={`/shop/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-primary/5"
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
        {product.category ? (
          <span className="absolute left-2 top-2 rounded-full bg-primary/85 px-2 py-0.5 text-[10px] uppercase tracking-wider text-background">
            {product.category.name}
          </span>
        ) : null}
      </Link>
      <div className="p-3 sm:p-4">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[2.5rem] font-heading text-base leading-snug text-primary transition group-hover:text-secondary sm:text-lg">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 text-sm font-medium text-primary">
          {formatPKR(product.price)}
        </p>
        <p className="mt-0.5 text-xs text-muted">
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </p>
        <Button
          type="button"
          size="sm"
          className="mt-3 w-full"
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
        >
          Add to cart
        </Button>
      </div>
    </article>
  );
}
