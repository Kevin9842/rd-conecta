import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

export type AppDbContext = PostgresJsDatabase<typeof schema>;

let instance: AppDbContext | undefined;

export function getDb(): AppDbContext {
  if (!instance) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        "Falta DATABASE_URL en .env.local para usar Drizzle ORM directamente.",
      );
    }
    // `prepare: false` es necesario cuando se conecta vía Supabase Transaction Pooler (PgBouncer).
    const client = postgres(connectionString, { prepare: false });
    instance = drizzle(client, { schema });
  }
  return instance;
}

// Equivalente a un DbContext de Entity Framework (ej: db.query.wallets.findFirst(...)).
export const db = new Proxy({} as AppDbContext, {
  get(_target, prop) {
    const target = getDb();
    const value = Reflect.get(target, prop, target);
    return typeof value === "function" ? value.bind(target) : value;
  },
});

export * from "./schema";

