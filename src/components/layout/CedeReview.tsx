"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Compass, Map, CalendarHeart, Users } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import labels from "@/lib/cede-labels.json";

const Review = createContext({ active: false, trip: false });
export const useReview = () => useContext(Review);

// Follow client-side journeys from Discover. Restore only the last reviewed URL
// on reload in this tab. The public homepage always exits the review.
export function ReviewBoundary({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [started, setStarted] = useState(false);
  const [trip, setTrip] = useState(false);
  const home = /^\/[^/]+\/?$/.test(path);
  const entry = path.endsWith("/cede");
  const active = !home && (entry || started);

  useEffect(() => {
    const sync = () => setTrip(location.hash === "#trip");
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [path]);

  useEffect(() => {
    let enabled = active;
    try {
      const key = "cede-review-path";
      enabled ||= !home && sessionStorage.getItem(key) === path;
      if (enabled) sessionStorage.setItem(key, path);
      else sessionStorage.removeItem(key);
    } catch { /* Navigation still works with storage blocked. */ }
    setStarted(enabled);
  }, [active, home, path]);

  return <Review.Provider value={{active, trip: path.endsWith("/preview") && trip}}>{children}</Review.Provider>;
}

const copy = {
  en: ["My Trip", "Gallery", "Itinerary & expenses"],
  es: ["Mi viaje", "Galería", "Itinerario y gastos"],
  de: ["Meine Reise", "Galerie", "Reiseplan & Ausgaben"],
  fr: ["Mon voyage", "Galerie", "Itinéraire et dépenses"],
  it: ["Il mio viaggio", "Galleria", "Itinerario e spese"],
  ar: ["رحلتي", "المعرض", "خط السير والنفقات"],
  ru: ["Моя поездка", "Галерея", "Маршрут и расходы"],
};

type Props = {lang: Locale; dict: Dictionary};

export function ReviewNav({lang, dict, mobile}: Props & {mobile?: boolean}) {
  const path = usePathname();
  const {trip} = useReview();
  const preview = path.endsWith("/preview");
  const selected = path.endsWith("/cede") ? 0 : path.endsWith("/my-plan") || trip ? 2 : preview ? 3 : 1;
  const names = [labels[lang].search, dict.nav.explore, copy[lang][0], labels[lang].groups];
  const icons = [Compass, Map, CalendarHeart, Users];
  return (
    <nav aria-label="Mallorca as Local" role={preview ? "tablist" : undefined}
      className={mobile ? "fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-white/10 bg-black/95 pb-[env(safe-area-inset-bottom)] md:hidden" : "hidden md:flex gap-5 lg:gap-8"}
      onKeyDown={event => {
        if (!preview || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const links = Array.from(event.currentTarget.querySelectorAll("a"));
        const delta = (event.key === "ArrowRight") !== (lang === "ar") ? 1 : -1;
        links[(links.indexOf(event.target as HTMLAnchorElement) + delta + links.length) % links.length].focus();
      }}>
      {["cede", "explore", "my-plan", "preview#groups"].map((route, i) => {
        const Icon = icons[i];
        return <Link key={route} href={`/${lang}/${route}`}
          role={preview ? "tab" : undefined}
          aria-selected={preview ? selected === i : undefined}
          aria-current={selected === i ? "page" : undefined}
          onClick={event => {
            if (preview && i === 3 && trip) {
              event.preventDefault();
              location.hash = "groups";
              window.scrollTo(0,0);
            }
          }}
          className={`flex items-center justify-center font-medium no-underline ${mobile ? "h-16 flex-col gap-1 text-[11px] leading-tight text-center" : "text-sm"} ${selected === i ? "text-[var(--color-gold)]" : "text-zinc-300 hover:text-white"}`}>
          {mobile && <Icon size={20} aria-hidden/>}{names[i]}
        </Link>;
      })}
    </nav>
  );
}

export function ReviewTools({lang,dict,plan}: Props & {plan?: boolean}) {
  const {active} = useReview();
  if (!active) return null;
  const links = plan ? [["preview#trip",copy[lang][2]]] :
    [["this-week",dict.nav.thisWeek],["gallery",copy[lang][1]],["communities",dict.nav.community]];
  return <div className="mt-4 flex flex-wrap gap-2">
    {links.map(([route,label]) => <Link key={route} href={`/${lang}/${route}`}
      className="inline-flex items-center rounded-full border border-white/20 px-4 min-h-11 text-sm text-[var(--color-gold)] hover:bg-white/10">{label} ↗</Link>)}
  </div>;
}
