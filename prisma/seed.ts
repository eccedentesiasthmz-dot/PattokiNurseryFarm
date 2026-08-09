import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import { defaultSiteSettings } from "../lib/site-settings";
import { categoriesContent } from "../constants/content";
import { defaultPlantAttributes } from "../lib/format";

const prisma = new PrismaClient();

const sampleProducts = [
  {
    name: "Areca Palm",
    price: 4500,
    compareAtPrice: 5200,
    stock: 40,
    categorySlug: "palms",
    ratingAvg: 4.8,
    ratingCount: 12,
    description:
      "Elegant indoor/outdoor palm ideal for living rooms, offices, and villa entrances.",
    image:
      "https://images.unsplash.com/photo-1509233725247-49e657c54213?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Money Plant Trailing",
    price: 800,
    compareAtPrice: 1100,
    stock: 120,
    categorySlug: "indoor",
    ratingAvg: 4.6,
    ratingCount: 28,
    description:
      "Fast-growing trailing money plant — perfect for shelves and hanging pots.",
    image:
      "https://images.unsplash.com/photo-1485955900004-4fe63eae4798?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Rose Bush Mix",
    price: 1500,
    compareAtPrice: 1900,
    stock: 80,
    categorySlug: "flowering",
    ratingAvg: 4.5,
    ratingCount: 9,
    description:
      "Seasonal flowering rose bushes selected for Punjabi climate gardens.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Mango Sapling (Desi)",
    price: 2200,
    compareAtPrice: 2800,
    stock: 55,
    categorySlug: "fruiting",
    ratingAvg: 4.9,
    ratingCount: 15,
    description:
      "Healthy mango sapling with strong root system for farmhouse orchards.",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Succulent Assorted Tray",
    price: 1800,
    compareAtPrice: 2400,
    stock: 60,
    categorySlug: "succulents",
    ratingAvg: 4.4,
    ratingCount: 7,
    description:
      "Assorted low-maintenance succulents for balconies and modern interiors.",
    image:
      "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Barrel Cactus",
    price: 2500,
    compareAtPrice: 3000,
    stock: 35,
    categorySlug: "cactus",
    ratingAvg: 4.7,
    ratingCount: 5,
    description:
      "Statement cactus for collectors and water-wise landscape accents.",
    image:
      "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Spiral Juniper",
    price: 8500,
    compareAtPrice: 10500,
    stock: 18,
    categorySlug: "spiral",
    ratingAvg: 5,
    ratingCount: 4,
    description:
      "Sculptural spiral topiary for premium driveway and entrance focal points.",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1000&q=80",
  },
  {
    name: "Shade Tree Sapling",
    price: 3500,
    compareAtPrice: 4200,
    stock: 45,
    categorySlug: "decorative-trees",
    ratingAvg: 4.6,
    ratingCount: 11,
    description:
      "Fast-establishing shade tree suitable for avenues and large plots.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=80",
  },
];

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@pattokinurseryfarm.com" },
    update: {},
    create: {
      name: "Site Admin",
      email: "admin@pattokinurseryfarm.com",
      passwordHash,
      role: Role.ADMIN,
      phone: "+92 300 1234567",
    },
  });

  await prisma.user.upsert({
    where: { email: "staff@pattokinurseryfarm.com" },
    update: {},
    create: {
      name: "Nursery Staff",
      email: "staff@pattokinurseryfarm.com",
      passwordHash,
      role: Role.STAFF,
      phone: "+92 300 7654321",
    },
  });

  await prisma.user.upsert({
    where: { email: "customer@example.com" },
    update: {},
    create: {
      name: "Demo Customer",
      email: "customer@example.com",
      passwordHash,
      role: Role.CUSTOMER,
      phone: "+92 333 1112233",
      address: "House 12, Model Town",
      city: "Lahore",
    },
  });

  for (const cat of categoriesContent.items) {
    await prisma.category.upsert({
      where: { slug: cat.id },
      update: {
        name: cat.name,
        description: cat.description,
        image: cat.image,
      },
      create: {
        name: cat.name,
        slug: cat.id,
        description: cat.description,
        image: cat.image,
      },
    });
  }

  for (const p of sampleProducts) {
    const category = await prisma.category.findUnique({
      where: { slug: p.categorySlug },
    });
    if (!category) continue;
    const slug = slugify(p.name);
    await prisma.product.upsert({
      where: { slug },
      update: {
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        stock: p.stock,
        description: p.description,
        images: JSON.stringify([p.image]),
        attributes: JSON.stringify(defaultPlantAttributes),
        ratingAvg: p.ratingAvg,
        ratingCount: p.ratingCount,
        featured: true,
        published: true,
      },
      create: {
        name: p.name,
        slug,
        description: p.description,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        stock: p.stock,
        images: JSON.stringify([p.image]),
        attributes: JSON.stringify(defaultPlantAttributes),
        ratingAvg: p.ratingAvg,
        ratingCount: p.ratingCount,
        featured: true,
        published: true,
        categoryId: category.id,
      },
    });
  }

  const defaults = defaultSiteSettings();
  for (const [key, value] of Object.entries(defaults)) {
    await prisma.siteSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }

  console.log("Seed complete.");
  console.log("Admin: admin@pattokinurseryfarm.com / Password123!");
  console.log("Staff: staff@pattokinurseryfarm.com / Password123!");
  console.log("Customer: customer@example.com / Password123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
