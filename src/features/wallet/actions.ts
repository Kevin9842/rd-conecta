"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// HU05: demo wallet credit; amount validation is repeated in the database function.
export async function topUp(formData: FormData) {
  const amount = Number(formData.get("amount"));
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10000) {
    redirect("/top-up?error=invalid_amount");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("top_up_with_receipt", { p_amount: amount });
  if (error) {
    if (error.message.includes("invalid_amount")) redirect("/top-up?error=invalid_amount");
    if (error.code === "PGRST202" || error.message.includes("Could not find the function")) {
      redirect("/top-up?error=migration_pending");
    }
    redirect("/top-up?error=transaction_failed");
  }

  const receiptId = Number(
    typeof data === "object" && data !== null && "transaction_id" in data
      ? data.transaction_id
      : NaN,
  );
  if (!Number.isSafeInteger(receiptId) || receiptId <= 0) redirect("/top-up?error=unknown");
  redirect(`/top-up?receipt=${receiptId}`);
}
