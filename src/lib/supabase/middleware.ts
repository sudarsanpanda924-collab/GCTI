import { type NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getSupabaseBrowserEnv } from "@/lib/supabase/env";

const protectedRoutes = [
  { prefix: "/student/dashboard", login: "/student/login" },
  { prefix: "/admin/dashboard", login: "/admin/login" },
];

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  });

  const env = getSupabaseBrowserEnv();

  if (!env) {
    return response;
  }

  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const guard = protectedRoutes.find((route) =>
    request.nextUrl.pathname.startsWith(route.prefix),
  );

  if (guard && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = guard.login;
    redirectUrl.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}
