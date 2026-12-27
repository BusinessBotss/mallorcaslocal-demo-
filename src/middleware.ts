import { type NextRequest } from "next/server";
import { i18nMiddleware } from "@/lib/i18n/middleware";

export function middleware(request: NextRequest) {
  return i18nMiddleware(request);
}

export const config = {
  matcher: ["/((?!_next|api|icons|favicon.ico|manifest.json|sw.js).*)"],
};
