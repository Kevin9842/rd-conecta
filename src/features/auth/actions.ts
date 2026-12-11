"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MESSAGES } from "@/lib/messages";

const knownCode = (code?: string) => (code && code in MESSAGES ? code : "unknown");
const field = (formData: FormData, name: string) => String(formData.get(name) ?? "").trim();

async function authCallbackUrl(flow: "signup" | "recovery") {
  const origin = process.env.SITE_URL?.trim() || (await headers()).get("origin");
  if (!origin) return null;

  try {
    const callback = new URL("/auth/confirm", origin);
    callback.searchParams.set("flow", flow);
    return callback.toString();
  } catch {
    return null;
  }
}

// HU01: Registro de usuario
export async function signUp(formData: FormData) {
  const fullName = field(formData, "fullName");
  const email = field(formData, "email");
  const password = String(formData.get("password") ?? "");
  if (!fullName || !email || !password) redirect("/register?error=missing_fields");

  const emailRedirectTo = await authCallbackUrl("signup");
  if (!emailRedirectTo) redirect("/register?error=auth_config_missing");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName }, emailRedirectTo },
  });
  if (error) redirect(`/register?error=${knownCode(error.code)}`);
  // No session means Supabase has "Confirm email" on.
  redirect(data.session ? "/" : "/login?message=check_email");
}

// HU02: Inicio de sesión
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

// HU02 Criterio 3: Recuperación de contraseña
export async function requestPasswordReset(formData: FormData) {
  const email = field(formData, "email");
  if (!email) redirect("/forgot-password?error=missing_fields");

  const emailRedirectTo = await authCallbackUrl("recovery");
  if (!emailRedirectTo) redirect("/forgot-password?error=auth_config_missing");

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: emailRedirectTo });
  if (error) redirect(`/forgot-password?error=${knownCode(error.code)}`);
  redirect("/login?message=reset_email_sent");
}

// HU02 Criterio 3: el usuario llega con sesión desde el enlace del correo y elige su nueva contraseña.
export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!password) redirect("/reset-password?error=missing_fields");
  if (password.length < 6) redirect("/reset-password?error=weak_password");

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(`/reset-password?error=${knownCode(error.code)}`);
  redirect("/?message=password_updated");
}

