"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  SlidersHorizontal,
  RotateCcw,
  Search,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  UsersRound,
} from "lucide-react";
import {
  categories,
  venues,
  HERO_IMAGE_ID,
  CLOUDINARY_BASE,
} from "@/data/venues";
import { VENUES, HIDDEN_GEMS } from "@/lib/preview-data";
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
import { appendReferral } from "@/components/ui/ReferralSelector";
import { useDiscovery } from "@/lib/discovery-context";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { AddToPlanButton } from "../ui/AddToPlanButton";
import type { Venue } from "@/types";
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

const picks = [
  "boat-rental",
  "beach-club-folies",
  "social-club",
  "sunsets-heatwave-boat",
].flatMap((slug) =>
  offers.filter((o) => o.venue.slug === slug).map((o) => o.venue),
);
const covers = ["panama-jack", "barbuda-beach", "tabana", "jet-ski-tour"];
function Photo({
  venue,
  priority = false,
}: {
  venue: Readonly<Venue>;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return <em aria-hidden="true" className={styles.fallback}>{venue.location} · Mallorca</em>;
  return (
    <Image
      unoptimized
      fill
      priority={priority}
      alt=""
      onError={() => setFailed(true)}
      src={CLOUDINARY_BASE + "/w_640,h_480,c_fill,q_auto,f_auto/" + venue.image}
    />
  );
}

function Reel({
  lang,
  open,
}: {
  lang: Locale;
  open: (v: Readonly<Venue>) => void;
}) {
  const t = labels[lang];
  const rail = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  function move(step: number) {
    const el = rail.current;
    if (!el) return;
    const target = (index + step + picks.length) % picks.length;
    el.scrollTo({ left: target * el.clientWidth * (lang === "ar" ? -1 : 1) });
  }
  if (!picks.length) return null;
  return (
    <section className={styles.reel} aria-label={t.picks}>
      <div
        className={styles.track}
        ref={rail}
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(Math.abs(el.scrollLeft) / el.clientWidth));
        }}
        onKeyDown={(e) => {
          if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            const next = (e.key === "ArrowRight") !== (lang === "ar");
            const target =
              (index + (next ? 1 : -1) + picks.length) % picks.length;
            (rail.current?.children[target] as HTMLElement)?.focus({
              preventScroll: true,
            });
            move(next ? 1 : -1);
          }
        }}
      >
        {picks.map((v, i) => (
          <button
            key={v.slug}
            tabIndex={i === index ? 0 : -1}
            onClick={() => open(v)}
          >
            <Photo venue={v} priority={i === 0} />
            <span>
              <small aria-hidden="true">{v.location}</small>
              {v.name} <ArrowUpRight aria-hidden />
            </span>
          </button>
        ))}
      </div>
      <div className={styles.index}>
        <span>{t.picks}</span>
        <b dir="ltr" aria-live="polite">
          0{index + 1} / 0{picks.length}
        </b>
      </div>
      {picks.length > 1 && (
        <div className={styles.arrows}>
          <button aria-label={t.prev} onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label={t.next} onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}

export function Cede({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = labels[lang];
  const discovery = useDiscovery();
  const [state, setState] = useState(() => parseIntent());
  const [draft, setDraft] = useState("");
  const [active, setActive] = useState(false);
  const [guided, setGuided] = useState(!t.example);
  const [expanded, setExpanded] = useState(false);
  const [focus, setFocus] = useState<Field | null>(null);
  const [detail, setDetail] = useState<Readonly<Venue> | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [notesPhoto, setNotesPhoto] = useState(true);
  const [example, setExample] = useState(0);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (detail) dialog.current?.showModal();
  }, [detail]);
  useEffect(() => {
    if (
      !t.example ||
      draft ||
      typing ||
      active ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = setInterval(() => setExample((i) => (i + 1) % 3), 4500);
    return () => clearInterval(id);
  }, [draft, typing, active, t]);
  // Seed CEDE state from DiscoveryContext on mount (if user set values via My Plan)
  const seeded = useRef(false);
  useEffect(() => {
    if (seeded.current || active) return;
    seeded.current = true;
    setState((prev) => {
      let next = prev;
      if (discovery.guestCount) {
        const n = parseInt(discovery.guestCount, 10);
        if (n > 0 && Number.isSafeInteger(n)) next = edit(next, "participants", n);
      }
      if (discovery.groupType) next = edit(next, "group", discovery.groupType);
      if (discovery.dates?.arrival) next = edit(next, "date", discovery.dates.arrival);
      return next === prev ? prev : next;
    });
  }, [discovery.guestCount, discovery.groupType, discovery.dates, active]);

  const results = active ? recommend(offers, state, lang) : [];
  const [asked, setAsked] = useState<Field[]>(fields);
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
  const filled = fields
    .filter((k) => display(k) || state.confidence[k] === "ambiguous")
    .sort(
      (a, b) =>
        Number(state.confidence[b] === "ambiguous") -
        Number(state.confidence[a] === "ambiguous"),
    );
  const firstChoice = results.find((r) => r.section !== "alternatives");
  const summary = filled
    .map((k) => t[k] + " · " + (display(k) || "?"))
    .join("\n");
  function syncToDiscovery(s: Discovery) {
    if (s.participants !== null) discovery.setGuestCount(String(s.participants));
    if (s.group) discovery.setGroupType(s.group);
    if (s.date) discovery.setDates({ arrival: s.date, departure: "" });
  }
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
    setAsked(unresolved(next));
    setState(next);
    syncToDiscovery(next);
    setActive(true);
    setGuided(false);
    setFocus(null);
    setExpanded(false);
  }
  function toggleGuide() {
    if (!guided && draft.trim() && draft !== state.query) search();
    else setAsked(unresolved(state));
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
        (!active ||
          asked.includes(k) ||
          (asked.includes("budget") && ["scope", "currency"].includes(k))) &&
        [
          "categories",
          "participants",
          "budget",
          "scope",
          "currency",
          "date",
        ].includes(k)),
  );
  const samples = [t.sample, t.meal, t.ride];
  const title = active
    ? [t.shortlist, display("activity") || display("categories")]
        .filter(Boolean)
        .join(" · ")
    : t.title;
  const words = title.split(" ");
  const split = Math.max(1, Math.floor(words.length * 0.55));
  function choose(category: Venue["category"]) {
    const base =
      draft !== state.query && draft.trim() ? parseIntent(draft) : state;
    const next = edit(base, "categories", [category]);
    const final = {
      ...next,
      activity: "",
      confidence: { ...next.confidence, activity: "unknown" as const },
    };
    setState(final);
    syncToDiscovery(final);
    setDraft(next.query);
    setActive(true);
    setFocus(null);
    setGuided(false);
    window.scrollTo({ top: 0 });
  }
  return (
    <div className={styles.page}>
      <section className={styles.hero} data-compact={active || guided}>
        <div className={styles.center}>
          <div className={styles.top}>
            <span className={styles.kicker}>
              Mallorca <i /> Illes Balears
            </span>
            <Link href={`/${lang}/preview#groups`}>
              <UsersRound size={17} />
              {t.groups}
            </Link>
          </div>
          <h1 key={title}>
            <span>{words.slice(0, split).join(" ")} </span>
            <strong>{words.slice(split).join(" ")}</strong>
          </h1>
          {t.example && (
            <form
              className={styles.search}
              onSubmit={(e) => {
                e.preventDefault();
                e.currentTarget.querySelector("input")?.blur();
                search();
              }}
            >
              <Search size={20} aria-hidden />
              <input
                aria-label={t.title}
                enterKeyHint="search"
                onFocus={() => setTyping(true)}
                onBlur={() => setTyping(false)}
                maxLength={240}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              {!typing && !draft && (
                <span key={example} aria-hidden>
                  {samples[example]}
                </span>
              )}
              <button aria-label={t.search} className={styles.gold}>
                <ArrowRight size={21} />
              </button>
            </form>
          )}
          {!active && t.example && (
            <div className={styles.suggestions}>
              {samples.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    const parsed = parseIntent(q);
                    setDraft(q);
                    setState(parsed);
                    syncToDiscovery(parsed);
                    setExpanded(false);
                    setActive(true);
                    setGuided(false);
                    setFocus(null);
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          <div className={styles.nav}>
            <button aria-expanded={guided} onClick={toggleGuide}>
              <SlidersHorizontal size={16} />
              {active ? t.edit : t.guide}
            </button>
            {!active && (
              <Link href={`/${lang}/explore`}>
                {dict.nav.explore} <ArrowUpRight size={15} />
              </Link>
            )}
            <Link href={`/${lang}/my-plan`}>
              {dict.nav.myPlan} <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        {!active && !guided && <Reel lang={lang} open={setDetail} />}
      </section>
      <div className={styles.content}>
        {active && (
          <div className={styles.row} key={state.query}>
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
                setAsked(fields);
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
        {!active && (
          <>
            <section className={styles.moods}>
              <h2>{t.mood}</h2>
              <div className={styles.tiles}>
                {choices.map((c) => {
                  const cover = offers.find(
                    (o) =>
                      o.venue.category === c.key &&
                      covers.includes(o.venue.slug),
                  )?.venue;
                  if (!cover) return null;
                  return (
                    <button
                      key={c.key}
                      aria-label={c.label[lang]}
                      onClick={() => choose(c.key)}
                    >
                      <Photo venue={cover} />
                      <span>
                        {c.label[lang]} <ArrowUpRight size={19} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
            {guided && <Reel lang={lang} open={setDetail} />}
            <aside className={styles.notes}>
              {notesPhoto && (
                <div>
                  <Image
                    unoptimized
                    fill
                    alt=""
                    onError={() => setNotesPhoto(false)}
                    src={
                      CLOUDINARY_BASE + "/w_1400,q_auto,f_auto/" + HERO_IMAGE_ID
                    }
                  />
                </div>
              )}
              <section>
                <p className={styles.kicker}>{t.notes}</p>
                <h2>
                  {HIDDEN_GEMS[0].name} <span> / </span> {HIDDEN_GEMS[3].name}
                </h2>
                <p>{t.tip}</p>
                <Link href={`/${lang}/preview#groups`}>
                  {t.together} <ArrowUpRight size={18} />
                </Link>
              </section>
            </aside>
          </>
        )}
        {active && (
          <>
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
                  <div className={styles.cards} data-size={list.length}>
                    {list.map(({ venue: v, signals, missing, pending }) => (
                      <article key={v.slug}>
                        <Link
                          aria-haspopup="dialog"
                          href={`/${lang}/venues/${v.slug}`}
                          onClick={(e) => {
                            if (!e.metaKey && !e.ctrlKey && !e.shiftKey) {
                              e.preventDefault();
                              setDetail(v);
                            }
                          }}
                        >
                          <div className={styles.photo}>
                            <Photo venue={v} />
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
                            {dict.venue.viewDetails} <ArrowUpRight size={16} />
                          </Link>
                          <AddToPlanButton slug={v.slug} dict={dict} />
                        </footer>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
            <div role="status" className={styles.notice}>
              {!firstChoice && (
                <p>
                  {t.empty}{" "}
                  {Array.from(new Set(results.flatMap((r) => r.missing)))
                    .map(label)
                    .join(" · ")}
                </p>
              )}
              <p>{t.exact}</p>
              <a
                href={whatsappLink(appendReferral([t.ask, summary].join("\n")))}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.ask} <ArrowUpRight size={16} />
              </a>
            </div>
            <p className={styles.disclaimer}>{dict.plan.disclaimer}</p>
          </>
        )}
      </div>
      <dialog
        ref={dialog}
        className={styles.sheet}
        aria-labelledby="venue-title"
        onClose={() => setDetail(null)}
      >
        {detail && (
          <>
            <button
              aria-label={dict.common.close}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
            <div className={styles.photo}>
              <Photo key={detail.slug} venue={detail} />
            </div>
            <section>
              <p className={styles.kicker}>
                {detail.location} · {categoryName(detail.category)}
              </p>
              <h2 id="venue-title">{detail.name}</h2>
              <p>{detail.description[lang]}</p>
              <Link href={`/${lang}/venues/${detail.slug}`}>
                {dict.venue.viewDetails} <ArrowUpRight size={16} />
              </Link>
              <footer>
                <AddToPlanButton slug={detail.slug} dict={dict} />
                <a
                  href={whatsappLink(
                    appendReferral(
                      [
                        detail.whatsappMessage || t.ask + " · " + detail.name,
                        summary,
                      ]
                        .filter(Boolean)
                        .join("\n"),
                    ),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.venue.requestViaWhatsapp} <ArrowUpRight size={16} />
                </a>
              </footer>
              <small>{dict.plan.disclaimer}</small>
            </section>
          </>
        )}
      </dialog>
    </div>
  );
}
