import { pgSchema, text, uuid } from "drizzle-orm/pg-core";

// Referencia externa al esquema `auth` administrado por Supabase (no se migra con Drizzle).
const authSchema = pgSchema("auth");

export const authUsers = authSchema.table("users", {
  id: uuid("id").primaryKey(),
  email: text("email"),
});

export type AuthUser = typeof authUsers.$inferSelect;

export type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

