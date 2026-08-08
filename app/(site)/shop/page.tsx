import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal, RevealItem, RevealStagger } from "@/components/ui/Reveal";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: {
        published: true,
        ...(category ? { category: { slug: category } } : {}),
        ...(q
          ? {
              OR: [
                { name: { contains: q } },
                { description: { contains: q } },
              ],
            }
          : {}),
      },
      include: { category: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ]);

  return (
    <div className="section-padding pt-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Online Nursery"
            title="Shop Premium Plants"
            subtitle="Browse export-quality and landscaping plants grown in Pattoki. Cash on delivery and bank transfer available at checkout."
          />
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-2">
          <Link
            href="/shop"
            className={`rounded-full px-4 py-2 text-sm ${
              !category
                ? "bg-primary text-background"
                : "border border-border text-primary hover:border-accent"
            }`}
          >
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/shop?category=${c.slug}`}
              className={`rounded-full px-4 py-2 text-sm ${
                category === c.slug
                  ? "bg-primary text-background"
                  : "border border-border text-primary hover:border-accent"
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>

        <form className="mt-6">
          <input
            name="q"
            defaultValue={q}
            placeholder="Search plants…"
            className="h-12 w-full max-w-md rounded-2xl border border-border bg-background px-4 text-sm outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          />
        </form>

        <RevealStagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <RevealItem key={product.id}>
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealStagger>
        {products.length === 0 ? (
          <p className="mt-12 text-center text-muted">No products found.</p>
        ) : null}
      </Container>
    </div>
  );
}
