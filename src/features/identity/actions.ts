"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function isValidDominicanCedula(raw: string): boolean {
  const clean = raw.replace(/\D/g, "");
  if (!/^\d{11}$/.test(clean)) return false;

  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const weight = i % 2 === 0 ? 1 : 2;
    let digit = Number(clean[i]) * weight;
    if (digit >= 10) digit = Math.floor(digit / 10) + (digit % 10);
    sum += digit;
  }
  const check = (10 - (sum % 10)) % 10;
  return check === Number(clean[10]);
}

// HU03: Vinculación de cédula (validación JCE + protección de datos sin almacenar chip).
export async function linkCedula(formData: FormData) {
  const clean = String(formData.get("cedula") ?? "").replace(/\D/g, "");
  if (!isValidDominicanCedula(clean)) {
    redirect("/identity?error=invalid_cedula");
  }

  const supabase = await createClient();
  const { error } = await supabase.rpc("link_cedula", { p_cedula: clean });

  if (error) {
    if (error.message.includes("cedula_already_linked")) {
      redirect("/identity?error=cedula_already_linked");
    }
    if (error.message.includes("user_already_linked")) {
      redirect("/identity?error=user_already_linked");
    }
    if (error.message.includes("invalid_cedula")) {
      redirect("/identity?error=invalid_cedula");
    }
    if (error.code === "PGRST202" || error.message.includes("Could not find the function")) {
      redirect("/identity?error=migration_pending");
    }
    redirect("/identity?error=unknown");
  }

  redirect("/identity?message=cedula_linked_ok");
}

