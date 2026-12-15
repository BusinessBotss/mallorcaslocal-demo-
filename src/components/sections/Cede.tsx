"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, venues, CLOUDINARY_BASE } from "@/data/venues";
import { recommend } from "@/lib/cede";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { VenueCategory } from "@/types";
import { AddToPlanButton } from "../ui/AddToPlanButton";
import { VenueImage } from "../ui/VenueImage";

const prompts = {
  en: ["What are you in the mood for?", "Try pizza or cocktails", "Find", "Another idea", "Start over", "No matches. Try a different keyword or category."],
  es: ["¿Qué te apetece?", "Prueba pizza o cócteles", "Buscar", "Otra idea", "Empezar de nuevo", "Sin resultados. Prueba otra palabra o categoría."],
  de: ["Worauf hast du Lust?", "Pizza oder Cocktails", "Suchen", "Andere Idee", "Neu starten", "Keine Treffer. Versuche ein anderes Wort oder eine andere Kategorie."],
  fr: ["De quoi avez-vous envie ?", "Pizza ou cocktails", "Chercher", "Autre idée", "Recommencer", "Aucun résultat. Essayez un autre mot ou une autre catégorie."],
  it: ["Cosa ti va di fare?", "Pizza o cocktail", "Cerca", "Altra idea", "Ricomincia", "Nessun risultato. Prova un’altra parola o categoria."],
  ar: ["ماذا تود أن تفعل؟", "بيتزا أو كوكتيلات", "بحث", "فكرة أخرى", "ابدأ من جديد", "لا توجد نتائج. جرب كلمة أو فئة أخرى."],
  ru: ["Чего хочется?", "Пицца или коктейли", "Найти", "Ещё идея", "Сначала", "Ничего не найдено. Попробуйте другое слово или категорию."],
};

const choices = categories.filter(c => venues.some(v => v.category === c.key));
const chip = "rounded-full border border-[var(--color-border-gold)] px-4 py-3 text-sm cursor-pointer aria-pressed:bg-[var(--color-gold)] aria-pressed:text-[var(--color-text-inverse)]";

export function Cede({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [title, hint, find, next, reset, empty] = prompts[lang];
  const [category, setCategory] = useState<VenueCategory | null>(null);
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const active = category || query;
  const results = active ? recommend(venues, lang, category, query) : [];
  const venue = results[index];

  function choose(key: VenueCategory | null, text: string) {
    setCategory(key);
    setQuery(text.trim());
    setDraft(text);
    setIndex(0);
  }

  return (
    <section id="cede" className="px-[var(--gutter)] py-12 mx-auto max-w-4xl">
      <p className="uppercase tracking-widest text-xs text-[var(--color-gold)]">Magaluf · Mallorca</p>
      <h2 className="text-3xl font-bold mt-2 mb-6">{title}</h2>
      <div className="flex flex-wrap gap-2">
        {choices.map(c => (
          <button key={c.key} className={chip} aria-pressed={category === c.key}
            onClick={() => choose(category === c.key ? null : c.key, draft)}>
            {c.label[lang]}
          </button>
        ))}
      </div>
      <form className="flex gap-2 my-4" onSubmit={event => {
        event.preventDefault();
        choose(category, draft);
      }}>
        <input className="min-w-0 flex-1 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] px-4"
          aria-label={hint} placeholder={hint} maxLength={160} value={draft}
          onChange={event => setDraft(event.target.value)} />
        <button className={chip} disabled={!category && !draft.trim()}>{find}</button>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {venue ? (
          <article className="grid sm:grid-cols-2 rounded-3xl overflow-hidden bg-[var(--glass-bg)] border border-[var(--glass-border)]">
            <div className="relative min-h-52">
              <VenueImage src={CLOUDINARY_BASE + "/w_640,h_640,c_fill,q_auto,f_auto/" + venue.image}
                alt={venue.name} sizes="(max-width:640px) 100vw, 420px" className="object-cover" />
            </div>
            <div className="p-6 space-y-4">
              <p className="text-sm text-[var(--color-gold)]">{index + 1} / {results.length} · {venue.location}</p>
              <h3 className="text-2xl font-bold">{venue.name}</h3>
              <p>{venue.tagline[lang]}</p>
              <Link className="block underline" href={`/${lang}/venues/${venue.slug}`}>{dict.venue.viewDetails}</Link>
              <AddToPlanButton slug={venue.slug} dict={dict} />
            </div>
          </article>
        ) : active ? <p>{empty}</p> : null}
      </div>
      {active && <div className="flex flex-wrap items-center gap-4 mt-4">
        {results.length > 1 && <button className={chip} onClick={() => setIndex((index + 1) % results.length)}>{next}</button>}
        <button className="underline py-3" onClick={() => choose(null, "")}>{reset}</button>
        <Link className="ms-auto underline" href={`/${lang}/my-plan`}>{dict.nav.myPlan}</Link>
      </div>}
    </section>
  );
}
