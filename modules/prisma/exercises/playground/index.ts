import "dotenv/config";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "./prisma/contract.d.ts";
import contractJson from "./prisma/contract.json" with { type: "json" };

const db = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: process.env["DATABASE_URL"]!,
});

async function main() {
  // Ordem importa: primeiro quem aponta (Event), depois o apontado (Company).
  await db.orm.public.Event.where({}).deleteAll();
  await db.orm.public.Company.where({}).deleteAll();

  const acme = await db.orm.public.Company.create({
    name: "Acme",
    ceo: "Ana",
    state: "SP",
    cnpj: "12345678000199",
  });

  await db.orm.public.Event.create({
    name: "Tech Day",
    date: new Date("2026-12-05T19:00:00-03:00"),
    theme: "Web",
    minutes: 90,
    companyId: acme.id,
  });

  // include: traz a empresa junto, num único SQL.
  const events = await db.orm.public.Event.include("company").all();
  console.log(events);

  await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
