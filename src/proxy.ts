import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_PATHS = ["/login", "/register", "/forgot-password", "/auth/confirm"];

function publicBaseUrl(request: NextRequest) {
  return process.env.SITE_URL?.trim() || request.nextUrl.origin;
}

// Refreshes the Supabase session on every request and sends guests to /login.
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet, headers) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
          Object.entries(headers).forEach(([key, value]) => response.headers.set(key, value));
        },
      },
    },
  );

  const { data } = await supabase.auth.getClaims();
  const isPublic = PUBLIC_PATHS.includes(request.nextUrl.pathname);

  if (!data?.claims && !isPublic) {
    const loginUrl = new URL("/login", publicBaseUrl(request));
    const message = request.nextUrl.searchParams.get("message");
    if (message) loginUrl.searchParams.set("message", message);
    return NextResponse.redirect(loginUrl);
  }
  if (data?.claims && isPublic && request.nextUrl.pathname !== "/auth/confirm") {
    const homeUrl = new URL("/", publicBaseUrl(request));
    const message = request.nextUrl.searchParams.get("message");
    if (message) homeUrl.searchParams.set("message", message);
    return NextResponse.redirect(homeUrl);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
