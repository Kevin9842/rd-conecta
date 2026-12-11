import { createClient } from "@/lib/supabase/server";

export type HistoryItem = {
  id: number;
  type: "top_up" | "metro_payment";
  amount: number;
  description: string | null;
  createdAt: string;
};

// HU11: Historial de viajes y pagos del usuario autenticado.
export async function getTransactionHistory(limit = 50): Promise<HistoryItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("transactions")
    .select("id, type, amount, description, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    // Fallback por si aún no se ejecuta 002_identity_and_metro.sql (columna description).
    const fallback = await supabase
      .from("transactions")
      .select("id, type, amount, created_at")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (fallback.error || !fallback.data) return [];
    return fallback.data.map((row) => ({
      id: row.id,
      type: row.type as HistoryItem["type"],
      amount: Number(row.amount),
      description: null,
      createdAt: row.created_at,
    }));
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    type: row.type as HistoryItem["type"],
    amount: Number(row.amount),
    description: row.description ?? null,
    createdAt: row.created_at,
  }));
}

