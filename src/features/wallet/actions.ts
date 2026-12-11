"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isTransportService } from "@/features/metro/services";

// HU05: demo wallet credit; amount validation is repeated in the database function.
export async function topUp(_previousState: null, formData: FormData): Promise<never> {
  const transportParam = formData.get("transport");
  const transport = isTransportService(transportParam) ? transportParam : null;

  function redirectWithError(error: string): never {
    const params = new URLSearchParams({ error });
    if (transport) params.set("transport", transport);
    redirect(`/top-up?${params}`);
  }

  const amount = Number(formData.get("amount"));
  if (!Number.isFinite(amount) || amount <= 0 || amount > 10000) {
    redirectWithError("invalid_amount");
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("top_up_with_receipt", { p_amount: amount });
  if (error) {
    const message = typeof error.message === "string" ? error.message : "";
    if (message.includes("invalid_amount")) redirectWithError("invalid_amount");
    if (error.code === "PGRST202" || message.includes("Could not find the function")) {
      redirectWithError("migration_pending");
    }
    redirectWithError("transaction_failed");
  }

  const receiptId = Number(
    typeof data === "object" && data !== null && "transaction_id" in data
      ? data.transaction_id
      : NaN,
  );
  if (!Number.isSafeInteger(receiptId) || receiptId <= 0) redirectWithError("unknown");
  if (transport) redirect(`/metro?service=${transport}&receipt=${receiptId}`);
  redirect(`/top-up?receipt=${receiptId}`);
}
