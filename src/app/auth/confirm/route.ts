import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// HU02 Criterio 3: the reset email link brings a one-time code; trading it for a session lets the user set a new password.
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const supabase = await createClient();
  const { error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : { error: true };

  const target = error ? "/login?error=reset_link_invalid" : "/reset-password";
  return NextResponse.redirect(new URL(target, request.url));
}
