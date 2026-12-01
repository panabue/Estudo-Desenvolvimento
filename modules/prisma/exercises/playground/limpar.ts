// Apaga todos os eventos. Rode com: npx tsx limpar.ts
// Lição 3: antes da migration que cria companyId, a tabela Event precisa estar vazia.
import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./prisma/contract.d.ts";
import contractJson from "./prisma/contract.json" with { type: "json" };

const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: process.env["DATABASE_URL"]!,
});

await db.orm.public.Event.where({}).deleteAll();
console.log("Tabela Event vazia.");
await db.close();
