import { relations, sql } from "drizzle-orm";
import { bigint, check, numeric, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { authUsers } from "@/features/auth/models";

export const TRANSACTION_TYPES = ["top_up", "metro_payment", "omsa_payment", "cable_car_payment"] as const;
export type TransactionType = (typeof TRANSACTION_TYPES)[number];

// HU04: Billetera del ciudadano (1:1 con auth.users).
export const wallets = pgTable(
  "wallets",
  {
    userId: uuid("user_id")
      .primaryKey()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    balance: numeric("balance", { precision: 10, scale: 2 }).notNull().default("0"),
  },
  (table) => [check("wallets_balance_non_negative", sql`${table.balance} >= 0`)],
);

// HU05: Registro de movimientos de la billetera.
export const transactions = pgTable(
  "transactions",
  {
    id: bigint("id", { mode: "number" }).primaryKey().generatedAlwaysAsIdentity(),
    userId: uuid("user_id")
      .notNull()
      .references(() => authUsers.id, { onDelete: "cascade" }),
    type: text("type", { enum: TRANSACTION_TYPES }).notNull(),
    amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
    description: text("description"),
    balanceAfter: numeric("balance_after", { precision: 10, scale: 2 }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [check("transactions_amount_positive", sql`${table.amount} > 0`)],
);

// Propiedades de navegación estilo Entity Framework.
export const walletsRelations = relations(wallets, ({ many }) => ({
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  wallet: one(wallets, {
    fields: [transactions.userId],
    references: [wallets.userId],
  }),
}));

export type Wallet = typeof wallets.$inferSelect;
export type NewWallet = typeof wallets.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;

