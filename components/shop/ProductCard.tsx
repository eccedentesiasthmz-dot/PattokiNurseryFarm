"use client";

import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/ui/TiltCard";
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
    <TiltCard>
      <article className="group overflow-hidden rounded-3xl border border-border bg-background shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift">
        <Link href={`/shop/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(max-width:768px) 100vw, 33vw"
              className="object-cover transition duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-primary/5 text-muted">
              No image
            </div>
          )}
          {product.category ? (
            <span className="absolute left-3 top-3 rounded-full bg-primary/80 px-3 py-1 text-[10px] uppercase tracking-wider text-background">
              {product.category.name}
            </span>
          ) : null}
        </Link>
        <div className="p-5">
          <Link href={`/shop/${product.slug}`}>
            <h3 className="font-heading text-xl text-primary transition group-hover:text-secondary">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-sm text-muted">
            {formatPKR(product.price)} · {product.stock > 0 ? "In stock" : "Out of stock"}
          </p>
          <Button
            type="button"
            size="sm"
            className="mt-4"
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
    </TiltCard>
  );
}
