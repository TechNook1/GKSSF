import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let res = NextResponse.next({ request: req });
  if (!url || !key) return res;
  const s = createServerClient(url, key, { cookies: { getAll: () => req.cookies.getAll(), setAll: (list) => {
    list.forEach((c) => req.cookies.set(c.name, c.value));
    res = NextResponse.next({ request: req });
    list.forEach((c) => res.cookies.set(c.name, c.value, c.options));
  } } });
  const { data } = await s.auth.getUser();
  const path = req.nextUrl.pathname;
  const go = (to: string) => { const r = NextResponse.redirect(new URL(to, req.url)); res.cookies.getAll().forEach((c) => r.cookies.set(c)); return r; };
  if (!data.user) return path === "/login" ? res : go("/login");
  if (path !== "/change-password") {
    const { data: me } = await s.from("profiles").select("must_change_password").eq("id", data.user.id).maybeSingle();
    if (me?.must_change_password) return go("/change-password");
  }
  return res;
}
export const config = { matcher: ["/((?!_next|favicon.ico).*)"] };
