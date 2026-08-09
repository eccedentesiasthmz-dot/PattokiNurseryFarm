import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeaturedProductsCarousel } from "@/components/sections/FeaturedProductsCarousel";
import { Reveal } from "@/components/ui/Reveal";

export async function FeaturedProducts() {
  let products: Awaited<
    ReturnType<
      typeof prisma.product.findMany<{ include: { category: true } }>
    >
  > = [];

  try {
    products = await prisma.product.findMany({
      where: { published: true, featured: true },
      include: { category: true },
      orderBy: { updatedAt: "desc" },
      take: 12,
    });
  } catch {
    products = [];
  }

  if (products.length === 0) {
    try {
      products = await prisma.product.findMany({
        where: { published: true },
        include: { category: true },
        orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
        take: 8,
      });
    } catch {
      return null;
    }
  }

  if (products.length === 0) return null;

  return (
    <section id="featured-plants" className="section-padding bg-primary/[0.03]">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Featured Plants"
              title="Plants Our Customers Love"
              subtitle="A rotating selection from the nursery — mark plants as Featured in Admin to pin them here."
            />
            <Link
              href="/shop"
              className="text-sm font-medium text-secondary underline-offset-4 hover:underline"
            >
              View all plants
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-10">
          <FeaturedProductsCarousel products={products} />
        </Reveal>
      </Container>
    </section>
  );
}
