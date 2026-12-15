"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, SlidersHorizontal, RotateCcw, Search } from "lucide-react";
import {
  categories,
  venues,
  HERO_IMAGE_ID,
  CLOUDINARY_BASE,
} from "@/data/venues";
import { VENUES } from "@/lib/preview-data";
import { catalogue, recommend } from "@/lib/cede";
import {
  fields,
  parseIntent,
  edit,
  unresolved,
  madridToday,
  type Field,
  type Discovery,
} from "@/lib/cede-intent";
import labels from "@/lib/cede-labels.json";
import { whatsappLink } from "@/lib/constants";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { AddToPlanButton } from "../ui/AddToPlanButton";
import { AnimatedGroup } from "../motion-primitives/animated-group";
import styles from "./Cede.module.css";

const offers = catalogue(venues, VENUES);
const choices = categories.filter((c) =>
  offers.some((o) => o.venue.category === c.key),
);
const options: Partial<Record<Field, string[]>> = {
  group: ["friends", "family", "couple", "solo"],
  time: ["morning", "afternoon", "sunset", "night"],
  scope: ["total", "person"],
  currency: ["EUR", "USD", "GBP"],
  activity: [
    "boat",
    "jet ski",
    "water",
    "boat party",
    "cocktail",
    "premium",
    "chill",
  ],
  preference: ["private", "shared"],
};

export function Cede({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = labels[lang];
  const [state, setState] = useState(() => parseIntent());
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState(false);
  const [guided, setGuided] = useState(!t.example);
  const [expanded, setExpanded] = useState(false);
  const [focus, setFocus] = useState<Field | null>(null);
  const results = active ? recommend(offers, state, lang) : [];
  const unknown = unresolved(state);
  const sectionNames = ["verified", "confirmation", "alternatives"] as const;
  const translate = (key: string) =>
    key === "capacity"
      ? t.participants
      : Object.hasOwn(t, key)
        ? t[key as keyof typeof t]
        : key;
  const label = (key: string) =>
    translate(key === "jet ski" ? "jet" : key === "boat party" ? "party" : key);
  const categoryName = (key: string) =>
    choices.find((c) => c.key === key)?.label[lang] ?? key;
  function display(k: Field) {
    if (k === "categories")
      return state.categories.map(categoryName).join(", ");
    if (k === "budget" && state.budget !== null)
      return String(state.budget / 100);
    if (k === "restrictions") return state.restrictions;
    return label(String(state[k] ?? ""));
  }
  const filled = fields.filter(
    (k) => display(k) || state.confidence[k] === "ambiguous",
  );
  const firstChoice = results.find((r) => r.section !== "alternatives");
  const summary = filled
    .map((k) => t[k] + " · " + (display(k) || "?"))
    .join("\n");
  function search() {
    let next = draft === state.query ? state : parseIntent(draft);
    for (const key of fields) {
      if (
        state.confidence[key] === "confirmed" &&
        (next.confidence[key] === "unknown" ||
          next.confidence[key] === "ambiguous")
      )
        next = edit(next, key, state[key]);
    }
    setState(next);
    setActive(true);
    setGuided(false);
    setFocus(null);
    setExpanded(false);
  }
  function toggleGuide() {
    if (!guided && draft.trim() && draft !== state.query) search();
    setGuided(!guided);
    setFocus(null);
  }
  function change(k: Field, value: string) {
    setState((prev) => {
      if (k === "categories") {
        const category = choices.find((c) => c.key === value);
        return edit(prev, k, category ? [category.key] : []);
      }
      if (k === "budget" || k === "participants") {
        const n =
          value === ""
            ? null
            : Math.round(Number(value) * (k === "budget" ? 100 : 1));
        if (
          n !== null &&
          (!Number.isSafeInteger(n) || n < (k === "budget" ? 0 : 1))
        )
          return prev;
        return edit(prev, k, n);
      }
      return edit(prev, k, value);
    });
  }
  function control(k: Field) {
    const values = k === "categories" ? choices.map((c) => c.key) : options[k];
    const value =
      k === "categories"
        ? (state.categories[0] ?? "")
        : k === "budget"
          ? state.budget === null
            ? ""
            : state.budget / 100
          : (state[k] ?? "");
    const type =
      k === "date" ? "date" : k === "restrictions" ? "text" : "number";
    return (
      <label key={k}>
        {t[k]}
        {state.confidence[k] === "ambiguous" ? " ?" : ""}
        {values ? (
          <select value={value} onChange={(e) => change(k, e.target.value)}>
            <option value="">{t.flexible}</option>
            {[...new Set([...values, ...(value ? [String(value)] : [])])].map(
              (v) => (
                <option key={v} value={v}>
                  {k === "categories" ? categoryName(v) : label(v)}
                </option>
              ),
            )}
          </select>
        ) : (
          <input
            type={type}
            value={value}
            min={k === "date" ? madridToday() : k === "budget" ? 0 : 1}
            step={k === "budget" ? "0.01" : undefined}
            maxLength={160}
            placeholder={t.flexible}
            onChange={(e) => change(k, e.target.value)}
          />
        )}
      </label>
    );
  }
  const visible = fields.filter(
    (k) => !["currency", "scope"].includes(k) || state.budget !== null,
  );
  const questions = visible.filter(
    (k) =>
      expanded ||
      k === focus ||
      (focus === "budget" && ["currency", "scope"].includes(k)) ||
      (!focus &&
        (!active || unknown.includes(k)) &&
        [
          "categories",
          "participants",
          "budget",
          "scope",
          "currency",
          "date",
        ].includes(k)),
  );
  return (
    <div className={styles.page}>
      <section className={styles.hero} data-compact={active || guided}>
        <Image
          unoptimized
          fill
          priority
          alt=""
          src={CLOUDINARY_BASE + "/w_1400,q_auto,f_auto/" + HERO_IMAGE_ID}
          className="object-cover"
        />
        <div className={styles.center}>
          <p className={styles.kicker}>
            MALLORCA &nbsp; / &nbsp; ILLES BALEARS
          </p>
          <AnimatedGroup preset="fade">
            <h1>{t.title}</h1>
          </AnimatedGroup>
          {t.example && (
            <form
              className={styles.search}
              onSubmit={(e) => {
                e.preventDefault();
                search();
              }}
            >
              <Search size={20} aria-hidden />
              <input
                aria-label={t.title}
                placeholder={t.example}
                maxLength={240}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button aria-label={t.search} className={styles.gold}>
                <span>{t.search}</span>
                <ArrowRight size={20} />
              </button>
            </form>
          )}
          <div className={styles.row}>
            {choices.map((c) => (
              <button
                key={c.key}
                aria-pressed={state.categories.includes(c.key)}
                onClick={() => {
                  const base =
                    draft !== state.query && draft.trim()
                      ? parseIntent(draft)
                      : state;
                  const next = edit(base, "categories", [c.key]);
                  setState({
                    ...next,
                    activity: "",
                    confidence: { ...next.confidence, activity: "unknown" },
                  });
                  setDraft(next.query);
                  setActive(true);
                  setFocus(null);
                }}
              >
                {c.label[lang]}
              </button>
            ))}
          </div>
          <div className={styles.nav}>
            <button aria-expanded={guided} onClick={toggleGuide}>
              <SlidersHorizontal size={16} />
              {active ? t.edit : t.guide}
            </button>
            <Link href={`/${lang}/explore`}>{dict.nav.explore}</Link>
            <Link href={`/${lang}/preview#groups`}>{t.groups}</Link>
            <Link href={`/${lang}/my-plan`}>{dict.nav.myPlan}</Link>
          </div>
        </div>
      </section>
      <div className={styles.content}>
        {active && (
          <div className={styles.row}>
            {filled.map((k) => (
              <button
                key={k}
                onClick={() => {
                  setGuided(true);
                  setExpanded(false);
                  setFocus(k);
                }}
              >
                {t[k]} · {display(k) || "?"}
              </button>
            ))}
            <button
              onClick={() => {
                setState(parseIntent());
                setDraft("");
                setActive(false);
                setGuided(!t.example);
                setExpanded(false);
                setFocus(null);
              }}
            >
              <RotateCcw size={14} />
              {t.reset}
            </button>
          </div>
        )}
        {guided && (
          <form
            className={styles.guide}
            onSubmit={(e) => {
              e.preventDefault();
              setActive(true);
              setGuided(false);
              setFocus(null);
              setExpanded(false);
            }}
          >
            <div className={styles.grid}>{questions.map(control)}</div>
            <div className={styles.nav}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => {
                  setFocus(null);
                  setExpanded(!expanded);
                }}
              >
                {expanded ? t.guide : t.more}
              </button>
              <button className={styles.gold}>
                {t.search}
                <ArrowRight size={18} />
              </button>
            </div>
          </form>
        )}
        {active && (
          <>
            <div role="status" className={styles.notice}>
              {!results.some((r) => r.section === "verified") && (
                <p>
                  {t.empty}{" "}
                  {Array.from(
                    new Set(
                      firstChoice?.pending ?? results.flatMap((r) => r.missing),
                    ),
                  )
                    .map(label)
                    .join(" · ")}
                </p>
              )}
              <p>{t.exact}</p>
              <a
                href={whatsappLink([t.ask, summary].join("\n"))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.ask} ↗
              </a>
            </div>
            {sectionNames.map((section) => {
              const list = results
                .filter((r) => r.section === section)
                .slice(0, section === "alternatives" ? 3 : undefined);
              if (!list.length) return null;
              return (
                <section key={section} data-section={section}>
                  <h2>
                    {t[section]} <small>{list.length}</small>
                  </h2>
                  <div className={styles.cards}>
                    {list.map(({ venue: v, signals, missing, pending }) => (
                      <article key={v.slug}>
                        <Link href={`/${lang}/venues/${v.slug}`}>
                          <div className={styles.photo}>
                            <Image
                              unoptimized
                              fill
                              className="object-cover"
                              alt={v.name}
                              src={
                                CLOUDINARY_BASE +
                                "/w_640,h_480,c_fill,q_auto,f_auto/" +
                                v.image
                              }
                            />
                          </div>
                          <p className={styles.kicker}>
                            {v.location} · {categoryName(v.category)}
                          </p>
                          <h3>{v.name}</h3>
                          <p>{v.tagline[lang]}</p>
                        </Link>
                        {[
                          [t.why, signals],
                          [t.changed, missing],
                          [t.pending, pending],
                        ].map(([title, items]) =>
                          Array.isArray(items) && items.length > 0 ? (
                            <p key={String(title)}>
                              <strong>{title}</strong> ·{" "}
                              {items.map(label).join(", ")}
                            </p>
                          ) : null,
                        )}
                        <footer>
                          <Link href={`/${lang}/venues/${v.slug}`}>
                            {dict.venue.viewDetails} ↗
                          </Link>
                          <AddToPlanButton slug={v.slug} dict={dict} />
                        </footer>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
            <p className={styles.notice}>{dict.plan.disclaimer}</p>
          </>
        )}
      </div>
    </div>
  );
}
