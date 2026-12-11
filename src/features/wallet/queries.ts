import { createClient } from "@/lib/supabase/server";

export type WalletOverview = {
  fullName: string;
  balance: number | null;
};

// HU04: consulta de saldo de la billetera del usuario autenticado.
export async function getWalletOverview(): Promise<WalletOverview> {
  const supabase = await createClient();
  const [{ data: claims }, { data: wallet, error }] = await Promise.all([
    supabase.auth.getClaims(),
    // RLS returns only this user's wallet.
    supabase.from("wallets").select("balance").single(),
  ]);

  const fullName = String(claims?.claims.user_metadata?.full_name ?? "ciudadano");

  return {
    fullName,
    balance: error || !wallet ? null : Number(wallet.balance),
  };
}

