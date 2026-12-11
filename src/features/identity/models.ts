import { sql } from "drizzle-orm";
import { check, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { authUsers } from "@/features/auth/models";

// HU03: Vinculación de cédula (sin datos del chip; solo referencia única y versión enmascarada).
export const identities = pgTable(
  "identities",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    cedula: text("cedula").notNull().unique(),
    cedulaMasked: text("cedula_masked").notNull(),
    verifiedAt: timestamp("verified_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [check("identities_cedula_format", sql`${table.cedula} ~ '^\\d{11}$'`)],
);

export type Identity = typeof identities.$inferSelect;
export type NewIdentity = typeof identities.$inferInsert;

