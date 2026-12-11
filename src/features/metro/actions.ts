"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isTransportService } from "./services";

// HU06 + HU07: atomic public transport payment and transaction history entry.
export async function payPublicTransport(formData: FormData) {
  const service = formData.get("service");
  if (!isTransportService(service)) {
    redirect("/metro?error=transaction_failed");
  }

  const supabase = await createClient();

  const { data, error } = await supabase.rpc("pay_public_transport", { p_service: service });

  if (error) {
    if (error.message.includes("insufficient_balance")) {
      redirect(`/metro?error=insufficient_balance&service=${service}`);
    }
    if (error.code === "PGRST202" || error.message.includes("Could not find the function")) {
      redirect("/metro?error=migration_pending");
    }
    redirect("/metro?error=transaction_failed");
  }

  const receiptId = Number(
    typeof data === "object" && data !== null && "transaction_id" in data
      ? data.transaction_id
      : NaN,
  );
  if (!Number.isSafeInteger(receiptId) || receiptId <= 0) redirect("/metro?error=transaction_failed");
  redirect(`/metro?receipt=${receiptId}`);
}

