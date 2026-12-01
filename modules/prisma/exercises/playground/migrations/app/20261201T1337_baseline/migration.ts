#!/usr/bin/env -S node
import type { Contract as End } from "../../snapshots/70d932b31b3260aed0153a18c28e79772b3bcf00c2e15d6685b37a4e50d03b06/contract";
import endContract from "../../snapshots/70d932b31b3260aed0153a18c28e79772b3bcf00c2e15d6685b37a4e50d03b06/contract.json" with { type: "json" };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from "@prisma/orm-postgres/migration";

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: "public" }),
      this.createTable({
        schema: "public",
        table: "Book",
        columns: [
          col("createdAt", "timestamptz(3)", {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: "pg/timestamptz-date@1", typeParams: { precision: 3 } },
          }),
          col("finishedAt", "timestamptz(3)", {
            codecRef: { codecId: "pg/timestamptz-date@1", typeParams: { precision: 3 } },
          }),
          col("id", "SERIAL", { notNull: true, codecRef: { codecId: "pg/int4@1" } }),
          col("isbn", "text", { notNull: true, codecRef: { codecId: "pg/text@1" } }),
          col("rating", "int4", { codecRef: { codecId: "pg/int4@1" } }),
          col("title", "text", { notNull: true, codecRef: { codecId: "pg/text@1" } }),
        ],
        constraints: [primaryKey(["id"])],
      }),
      this.createTable({
        schema: "public",
        table: "Event",
        columns: [
          col("company", "text", { notNull: true, codecRef: { codecId: "pg/text@1" } }),
          col("date", "timestamptz(3)", {
            notNull: true,
            codecRef: { codecId: "pg/timestamptz-date@1", typeParams: { precision: 3 } },
          }),
          col("id", "SERIAL", { notNull: true, codecRef: { codecId: "pg/int4@1" } }),
          col("minutes", "int4", { notNull: true, codecRef: { codecId: "pg/int4@1" } }),
          col("name", "text", { notNull: true, codecRef: { codecId: "pg/text@1" } }),
          col("theme", "text", { notNull: true, codecRef: { codecId: "pg/text@1" } }),
        ],
        constraints: [primaryKey(["id"])],
      }),
      this.addUnique({
        schema: "public",
        table: "Book",
        constraint: "Book_isbn_key",
        columns: ["isbn"],
      }),
      this.addUnique({
        schema: "public",
        table: "Event",
        constraint: "Event_company_key",
        columns: ["company"],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
