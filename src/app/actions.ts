"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MESSAGES } from "@/lib/messages";

const knownCode = (code?: string) => (code && code in MESSAGES ? code : "unknown");
const field = (formData: FormData, name: string) => String(formData.get(name) ?? "").trim();

// HU01
export async function signUp(formData: FormData) {
  const fullName = field(formData, "fullName");
  const email = field(formData, "email");
  const password = String(formData.get("password") ?? "");
  if (!fullName || !email || !password) redirect("/register?error=missing_fields");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  });
  if (error) redirect(`/register?error=${knownCode(error.code)}`);
  // No session means Supabase has "Confirm email" on.
  redirect(data.session ? "/" : "/login?message=check_email");
}

// HU02
export async function signIn(formData: FormData) {
  const email = field(formData, "email");
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/login?error=missing_fields");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect(`/login?error=${knownCode(error.code)}`);
  redirect("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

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
