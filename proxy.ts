import { NextRequest, NextResponse } from "next/server";

type MeResponse = { data?: { user?: { role?: string; isEmailVerified?: boolean } } };

export async function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get("getlens_session");
  if (!sessionCookie) return NextResponse.redirect(new URL("/login", request.url));

  const apiBase = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api").replace(/\/$/, "");
  try {
    const response = await fetch(`${apiBase}/auth/me`, {
      headers: { cookie: request.headers.get("cookie") || "" },
      cache: "no-store",
    });

    if (response.status === 401 || response.status === 403) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (!response.ok) return NextResponse.next();

    const result = await response.json() as MeResponse;
    const user = result.data?.user;
    if (!user?.isEmailVerified) return NextResponse.redirect(new URL("/login", request.url));
    if (user.role !== "USER") return NextResponse.redirect(new URL("/", request.url));
    return NextResponse.next();
  } catch {
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/home/:path*"],
};
