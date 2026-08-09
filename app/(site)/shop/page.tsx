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

  type ShopProduct = Awaited<
    ReturnType<
      typeof prisma.product.findMany<{ include: { category: true } }>
    >
  >[number];
  type ShopCategory = Awaited<
    ReturnType<typeof prisma.category.findMany>
  >[number];

  let products: ShopProduct[] = [];
  let categories: ShopCategory[] = [];
  let dbUnavailable = false;

  try {
    [products, categories] = await Promise.all([
      prisma.product.findMany({
        where: {
          published: true,
          ...(category ? { category: { slug: category } } : {}),
          ...(q
            ? {
                OR: [
                  { name: { contains: q, mode: "insensitive" } },
                  { description: { contains: q, mode: "insensitive" } },
                ],
              }
            : {}),
        },
        include: { category: true },
        orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      }),
      prisma.category.findMany({ orderBy: { name: "asc" } }),
    ]);
  } catch {
    dbUnavailable = true;
  }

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

        {dbUnavailable ? (
          <div className="mt-12 rounded-2xl border border-border bg-primary/[0.03] px-6 py-10 text-center">
            <p className="font-heading text-xl text-primary">
              Shop is temporarily unavailable
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">
              Please try again shortly, or contact us on WhatsApp to place an
              order in the meantime.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm text-background"
            >
              Back to home
            </Link>
          </div>
        ) : (
          <>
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

            <RevealStagger className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {products.map((product) => (
                <RevealItem key={product.id}>
                  <ProductCard product={product} />
                </RevealItem>
              ))}
            </RevealStagger>
            {products.length === 0 ? (
              <p className="mt-12 text-center text-muted">No products found.</p>
            ) : null}
          </>
        )}
      </Container>
    </div>
  );
}
