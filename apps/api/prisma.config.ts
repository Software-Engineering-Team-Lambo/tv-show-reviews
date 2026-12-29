import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Use process.env directly so commands like `prisma generate` work
    // without DATABASE_URL set (e.g. in CI build jobs).
    url: process.env.DATABASE_URL ?? "",
  },
});
