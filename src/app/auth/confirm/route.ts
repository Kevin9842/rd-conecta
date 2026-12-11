import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

const EMAIL_OTP_TYPES = new Set<EmailOtpType>(["signup", "recovery"]);

// Supabase can return a PKCE code or a token_hash/type pair, depending on the email template.
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const code = params.get("code");
  const tokenHash = params.get("token_hash");
  const type = params.get("type") as EmailOtpType | null;
  const flow = params.get("flow");
  const publicBaseUrl = process.env.SITE_URL?.trim() || request.nextUrl.origin;
  const supabase = await createClient();

  let verified = false;
  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    verified = !error;
  } else if (tokenHash && type && EMAIL_OTP_TYPES.has(type)) {
    const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
    verified = !error;
  }

  if (!verified) {
    const errorCode = flow === "recovery" || type === "recovery"
      ? "reset_link_invalid"
      : "activation_link_invalid";
    return NextResponse.redirect(new URL(`/login?error=${errorCode}`, publicBaseUrl));
  }

  const target = flow === "recovery" || type === "recovery"
    ? "/reset-password"
    : "/login?message=email_confirmed";
  return NextResponse.redirect(new URL(target, publicBaseUrl));
}
