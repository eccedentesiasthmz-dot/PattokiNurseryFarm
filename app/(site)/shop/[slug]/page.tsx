import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { formatPKR, parseImages } from "@/lib/format";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { Reveal } from "@/components/ui/Reveal";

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

  return (
    <div className="section-padding pt-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-lift">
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
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs uppercase tracking-[0.2em] text-secondary">
              {product.category.name}
            </p>
            <h1 className="mt-3 font-heading text-4xl text-primary md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-heading text-3xl text-accent">
              {formatPKR(product.price)}
            </p>
            <p className="mt-6 leading-relaxed text-muted">{product.description}</p>
            <p className="mt-4 text-sm text-muted">
              Stock available: {product.stock}
            </p>
            <div className="mt-8">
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
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
