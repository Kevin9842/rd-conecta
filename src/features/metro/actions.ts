"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// HU06: Pago del Metro (tarifa RD$ 35.00). Descuento atómico y registro en historial.
export async function payMetro(formData: FormData) {
  const line = String(formData.get("line") ?? "Línea 1").trim() || "Línea 1";
  const supabase = await createClient();

  const { data: newBalance, error } = await supabase.rpc("pay_metro", { p_line: line });

  if (error) {
    if (error.message.includes("insufficient_balance")) {
      redirect("/metro?error=insufficient_balance");
    }
    if (error.code === "PGRST202" || error.message.includes("Could not find the function")) {
      redirect("/metro?error=migration_pending");
    }
    redirect("/metro?error=unknown");
  }

  const params = new URLSearchParams({
    message: "metro_paid_ok",
    line,
    balance: String(newBalance ?? ""),
  });
  redirect(`/metro?${params.toString()}`);
}

