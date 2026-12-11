"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// HU05: simulated top-up, the amount is validated again inside the top_up() SQL function.
export async function topUp(formData: FormData) {
  const amount = Number(formData.get("amount"));
  const method = String(formData.get("method") ?? "card");
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10000) {
    redirect("/top-up?error=invalid_amount");
  }

  // HU05 Criterio 3: Simulación de rechazo de entidad de pago sin modificar saldo.
  if (method === "declined_test") {
    redirect("/top-up?error=payment_declined");
  }

  const supabase = await createClient();
  const { data: newBalance, error } = await supabase.rpc("top_up", { p_amount: amount });
  if (error) redirect(`/top-up?error=${error.message === "invalid_amount" ? "invalid_amount" : "unknown"}`);

  const params = new URLSearchParams({
    message: "top_up_ok",
    recharged: String(amount),
    balance: String(newBalance ?? ""),
  });
  redirect(`/?${params.toString()}`);
}
