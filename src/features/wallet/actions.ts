"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// HU05: simulated top-up, the amount is validated again inside the top_up() SQL function.
export async function topUp(formData: FormData) {
  const amount = Number(formData.get("amount"));
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10000) {
    redirect("/top-up?error=invalid_amount");
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("top_up", { p_amount: amount });
  if (error) redirect(`/top-up?error=${error.message === "invalid_amount" ? "invalid_amount" : "unknown"}`);
  redirect("/?message=top_up_ok");
}

