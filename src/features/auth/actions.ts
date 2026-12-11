"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { MESSAGES } from "@/lib/messages";

const knownCode = (code?: string) => (code && code in MESSAGES ? code : "unknown");
const field = (formData: FormData, name: string) => String(formData.get(name) ?? "").trim();

// HU01: Registro de usuario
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

  const origin = (await headers()).get("origin") ?? "";
  const supabase = await createClient();
  // The email link lands on /auth/confirm, which signs the user in and sends them to /reset-password.
  await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/confirm` });
  redirect("/login?message=reset_email_sent");
}

// HU02 Criterio 3: el usuario llega con sesión desde el enlace del correo y elige su nueva contraseña.
export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (!password) redirect("/reset-password?error=missing_fields");

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect(`/reset-password?error=${knownCode(error.code)}`);
  redirect("/?message=password_updated");
}

