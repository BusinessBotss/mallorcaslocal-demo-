import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, isValidLocale } from "./config";

function getPreferredLocale(_request: NextRequest): string {
  // Priority: 1) explicit URL locale, 2) saved preference (cookie, future), 3) English
  // Browser accept-language detection intentionally disabled — English is always the default.
  return defaultLocale;
}

export function i18nMiddleware(request: NextRequest): NextResponse | undefined {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/icons") ||
    pathname.includes(".")
  ) {
    return undefined;
  }

  const segments = pathname.split("/");
  const maybeLocale = segments[1];

  if (isValidLocale(maybeLocale)) {
    return undefined;
  }

  const locale = getPreferredLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}
