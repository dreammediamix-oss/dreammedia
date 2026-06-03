import bcrypt from "bcryptjs";
import { PrismaClient, ProductionStage } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@dreammedia.studio";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";
  const adminName = "DreamMedia Admin";

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {
      name: adminName,
      passwordHash
    },
    create: {
      name: adminName,
      email: adminEmail,
      passwordHash
    }
  });

  const productions = [
    {
      title: "Silent Bloom",
      category: "Completed Film",
      stage: ProductionStage.COMPLETED,
      year: "2025",
      runtime: "17 min",
      logline:
        "A grieving botanist discovers messages hidden inside the petals of a rare midnight flower.",
      imageUrl:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
      highlighted: true
    },
    {
      title: "Gold Dust Summer",
      category: "Upcoming Production",
      stage: ProductionStage.UPCOMING,
      year: "2026",
      runtime: "22 min",
      logline:
        "A teenage projectionist races to save her family cinema during the town's final monsoon festival.",
      imageUrl:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      highlighted: false
    },
    {
      title: "The Last Rehearsal",
      category: "Selected Script",
      stage: ProductionStage.SELECTED,
      year: "In Development",
      runtime: "14 min",
      logline:
        "A theatre understudy and a washed-up actor find one night to salvage a final performance and their own futures.",
      imageUrl:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
      highlighted: true
    }
  ];

  for (const production of productions) {
    await prisma.production.upsert({
      where: { title: production.title },
      update: production,
      create: production
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
