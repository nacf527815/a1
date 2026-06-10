import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  }),
});

async function main() {
  const ps = await prisma.product.findMany({ orderBy: { id: "asc" } });
  for (const p of ps) {
    console.log(`${p.id}.jpg  →  [${p.category}] ${p.name} (${p.unit})`);
  }
}

main().finally(() => prisma.$disconnect());
