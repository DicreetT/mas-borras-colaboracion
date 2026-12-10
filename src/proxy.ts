import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export async function proxy(request: NextRequest) {
  // Phase 1 community fixtures must not touch the existing Supabase instance.
  // Real authentication remains in place for the legacy program's routes.
  const path = request.nextUrl.pathname;
  if (
    path === "/" ||
    path === "/manifest.webmanifest" ||
    [
      "/equipos",
      "/proyectos",
      "/calendario",
      "/colaborar",
      "/biblioteca",
      "/mi-espacio",
      "/propuestas",
      "/novedades",
      "/demo-documents",
    ].some((prefix) => path === prefix || path.startsWith(`${prefix}/`))
  ) {
    return NextResponse.next();
  }
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
