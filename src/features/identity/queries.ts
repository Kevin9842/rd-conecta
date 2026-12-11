import { createClient } from "@/lib/supabase/server";

export type IdentityStatus = {
  linked: boolean;
  cedulaMasked: string | null;
  verifiedAt: string | null;
};

// HU03: consulta el estado de vinculación de cédula del usuario autenticado.
export async function getIdentityStatus(): Promise<IdentityStatus> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("identities")
    .select("cedula_masked, verified_at")
    .maybeSingle();

  if (error || !data) {
    return { linked: false, cedulaMasked: null, verifiedAt: null };
  }

  return {
    linked: true,
    cedulaMasked: data.cedula_masked,
    verifiedAt: data.verified_at,
  };
}

