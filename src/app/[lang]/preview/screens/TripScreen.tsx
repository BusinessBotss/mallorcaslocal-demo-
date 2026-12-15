"use client";

import { useState, useEffect, useCallback } from "react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import {
  img,
  getVenue,
  type PreviewVenue,
  type ExpenseEntry,
  type ExpenseState,
  calculateBalances,
  formatCents,
} from "@/lib/preview-data";
import { WhatsAppCTA } from "@/components/preview/WhatsAppCTA";
import {
  saveTrip,
  EXPENSE_STORAGE_KEY,
  TRIP_DATES_KEY,
  type TripDates,
} from "@/components/preview/types";

function loadExpenses(): ExpenseState {
  try {
    const raw = localStorage.getItem(EXPENSE_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { members: [], expenses: [], currency: "EUR" };
}

function saveExpenses(state: ExpenseState) {
  try {
    localStorage.setItem(EXPENSE_STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function loadDates(): TripDates | null {
  try {
    const raw = localStorage.getItem(TRIP_DATES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveDates(dates: TripDates | null) {
  try {
    if (dates) {
      localStorage.setItem(TRIP_DATES_KEY, JSON.stringify(dates));
    } else {
      localStorage.removeItem(TRIP_DATES_KEY);
    }
  } catch {}
}

export function TripScreen({
  trip,
  setTrip,
  onClear,
  toggle,
  onVenue,
}: {
  trip: string[];
  onClear?: () => void;
  setTrip: (t: string[]) => void;
  toggle: (s: string) => void;
  onVenue: (s: string) => void;
}) {
  const venues = trip.map(getVenue).filter(Boolean) as PreviewVenue[];

  const [dates, setDates] = useState<TripDates | null>(null);
  const [expState, setExpState] = useState<ExpenseState>(loadExpenses);
  const [showExpenses, setShowExpenses] = useState(false);
  const [addExpForm, setAddExpForm] = useState(false);
  const [newMember, setNewMember] = useState("");

  useEffect(() => {
    setDates(loadDates());
  }, []);

  const updateDates = useCallback((d: TripDates | null) => {
    setDates(d);
    saveDates(d);
  }, []);

  const addMember = useCallback(() => {
    const name = newMember.trim();
    if (!name || expState.members.includes(name)) return;
    const next = { ...expState, members: [...expState.members, name] };
    setExpState(next);
    saveExpenses(next);
    setNewMember("");
  }, [newMember, expState]);

  const addExpense = useCallback(
    (entry: ExpenseEntry) => {
      const next = { ...expState, expenses: [...expState.expenses, entry] };
      setExpState(next);
      saveExpenses(next);
      setAddExpForm(false);
    },
    [expState]
  );

  const clearAll = () => {
    if (onClear) return onClear();
    setTrip([]);
    saveTrip([]);
  };

  const shareTrip = () => {
    const dateStr = dates
      ? `\n${dates.arrival} to ${dates.departure}\n`
      : "\n";
    const text =
      "My Mallorca Trip" +
      dateStr +
      "\n" +
      venues.map((v, i) => `${i + 1}. ${v.name} - ${v.location}`).join("\n") +
      "\n\nPlanned with Mallorca as Local";
    if (navigator.share) {
      navigator.share({ title: "My Mallorca Trip", text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).catch(() => {});
    }
  };

  const whatsappMsg =
    "Hi! Here's my Mallorca plan:\n\n" +
    (dates ? `Dates: ${dates.arrival} to ${dates.departure}\n\n` : "") +
    venues.map((v, i) => `${i + 1}. ${v.name}`).join("\n") +
    "\n\nPlease help me arrange these experiences!";

  const balances = showExpenses ? calculateBalances(expState) : null;

  return (
    <div className="pt-[max(16px,env(safe-area-inset-top,16px))] md:pt-4">
      <div className="px-5 md:px-12 lg:px-16 pt-4 pb-2 flex items-start justify-between">
        <div>
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.2}
            className="text-[32px] md:text-[42px] tracking-[-0.03em] leading-tight mb-1"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          >
            My Trip
          </TextEffect>
          <p
            className="text-sm opacity-50"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {venues.length
              ? `${venues.length} ${venues.length === 1 ? "experience" : "experiences"}`
              : "Start adding experiences"}
          </p>
        </div>
        {venues.length > 0 && (
          <div className="flex gap-2 mt-1">
            <button
              onClick={shareTrip}
              className="p-2 rounded-xl"
              style={{
                background: "var(--color-bg-elevated)",
                border: "1px solid var(--color-border)",
              }}
              aria-label="Share trip"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
              </svg>
            </button>
            <button
              onClick={clearAll}
              className="p-2 rounded-xl"
              style={{
                background: "var(--color-bg-elevated)",
                border: "1px solid var(--color-border)",
              }}
              aria-label="Clear trip"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Travel dates */}
      <div className="px-5 md:px-12 lg:px-16 py-3">
        <div
          className="rounded-2xl px-4 py-3"
          style={{
            background: "var(--color-bg-elevated)",
            border: "1px solid var(--color-border)",
          }}
        >
          <p
            className="text-[11px] tracking-[0.14em] uppercase mb-2.5"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Travel dates
          </p>
          <div className="flex gap-3">
            <label className="flex-1">
              <span
                className="text-[10px] opacity-40 block mb-1"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Arrival
              </span>
              <input
                type="date"
                value={dates?.arrival ?? ""}
                onChange={(e) =>
                  updateDates({
                    arrival: e.target.value,
                    departure: dates?.departure ?? "",
                  })
                }
                className="w-full bg-transparent text-sm py-1.5 border-b outline-none"
                style={{
                  fontFamily: "var(--font-body)",
                  borderColor: "var(--color-border)",
                  colorScheme: "dark",
                }}
              />
            </label>
            <label className="flex-1">
              <span
                className="text-[10px] opacity-40 block mb-1"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Departure
              </span>
              <input
                type="date"
                value={dates?.departure ?? ""}
                onChange={(e) =>
                  updateDates({
                    arrival: dates?.arrival ?? "",
                    departure: e.target.value,
                  })
                }
                className="w-full bg-transparent text-sm py-1.5 border-b outline-none"
                style={{
                  fontFamily: "var(--font-body)",
                  borderColor: "var(--color-border)",
                  colorScheme: "dark",
                }}
              />
            </label>
          </div>
          {dates?.arrival && dates?.departure && (
            <p className="text-[11px] opacity-40 mt-2" style={{ fontFamily: "var(--font-body)" }}>
              {Math.max(
                0,
                Math.ceil(
                  (new Date(dates.departure).getTime() -
                    new Date(dates.arrival).getTime()) /
                    86400000
                )
              )}{" "}
              nights
            </p>
          )}
        </div>
      </div>

      {venues.length === 0 ? (
        <div className="text-center px-8 md:px-12 pt-16 pb-12">
          <div className="mb-6 opacity-15">
            <svg
              width="56"
              height="56"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3
            className="text-xl font-bold mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Your trip awaits
          </h3>
          <p
            className="text-sm opacity-50 mb-6 max-w-[260px] mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Explore venues and add experiences to build your Mallorca itinerary
          </p>
        </div>
      ) : (
        <div className="px-5 md:px-12 lg:px-16 py-4">
          <AnimatedGroup
            preset="slide"
            className="rounded-2xl overflow-hidden mb-5"
          >
            <div
              style={{
                background: "var(--color-bg-elevated)",
                border: "1px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
              }}
            >
              {venues.map((v, i) => (
                <div
                  key={v.slug}
                  className="flex items-center gap-3.5 px-4 py-3"
                  style={{
                    borderBottom:
                      i < venues.length - 1
                        ? "1px solid var(--color-border)"
                        : "none",
                  }}
                >
                  <button
                    onClick={() => onVenue(v.slug)}
                    aria-label={`View ${v.name}`}
                    className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0"
                  >
                    <img
                      src={img(v.image, 120, 120)}
                      alt={v.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <button
                    onClick={() => onVenue(v.slug)}
                    aria-label={`View details for ${v.name}`}
                    className="flex-1 min-w-0 text-left"
                  >
                    <p
                      className="text-[13px] font-bold truncate"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {v.name}
                    </p>
                    <p className="text-[11px] opacity-50">{v.location}</p>
                  </button>
                  <span
                    className="text-[9px] font-semibold tracking-wider uppercase px-2 py-1 rounded-full flex-shrink-0"
                    style={{
                      fontFamily: "var(--font-display)",
                      background: "var(--color-gold-muted)",
                      color: "var(--color-gold)",
                    }}
                  >
                    On request
                  </span>
                  <button
                    onClick={() => toggle(v.slug)}
                    className="p-1.5 opacity-30 hover:opacity-60 transition-opacity"
                    aria-label={`Remove ${v.name}`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </AnimatedGroup>

          <WhatsAppCTA
            message={whatsappMsg}
            label="Request via WhatsApp"
          />
        </div>
      )}

      {/* Expense Splitter */}
      <div className="px-5 md:px-12 lg:px-16 pt-6 pb-8 max-w-[800px]">
        <button
          onClick={() => setShowExpenses(!showExpenses)}
          aria-expanded={showExpenses}
          aria-label="Trip expense splitter"
          className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl"
          style={{
            background: "var(--color-bg-elevated)",
            border: "1px solid var(--color-border)",
          }}
        >
          <div className="flex items-center gap-3">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: "var(--color-gold)" }}
            >
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
            </svg>
            <span
              className="text-[14px] font-bold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Split Expenses
            </span>
          </div>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="transition-transform"
            style={{
              transform: showExpenses ? "rotate(180deg)" : "none",
              opacity: 0.4,
            }}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        {showExpenses && (
          <div
            className="mt-3 rounded-2xl px-4 py-4"
            style={{
              background: "var(--color-bg-elevated)",
              border: "1px solid var(--color-border)",
            }}
          >
            {/* Members */}
            <p
              className="text-[11px] tracking-[0.14em] uppercase mb-3"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-gold)",
                fontWeight: 600,
              }}
            >
              Group members
            </p>
            <div className="flex gap-2 flex-wrap mb-3">
              {expState.members.map((m) => (
                <span
                  key={m}
                  className="px-3 py-1 rounded-full text-[12px] font-medium"
                  style={{
                    background: "var(--color-bg-card)",
                    border: "1px solid var(--color-border)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {m}
                </span>
              ))}
            </div>
            <div className="flex gap-2 mb-5">
              <input
                type="text"
                placeholder="Add member"
                value={newMember}
                onChange={(e) => setNewMember(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addMember()}
                className="flex-1 bg-transparent text-sm px-3 py-2 rounded-xl outline-none"
                style={{
                  fontFamily: "var(--font-body)",
                  border: "1px solid var(--color-border)",
                }}
              />
              <button
                onClick={addMember}
                className="px-4 py-2 rounded-xl text-[13px] font-bold"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "var(--color-gold)",
                  color: "var(--color-bg)",
                }}
              >
                Add
              </button>
            </div>

            {/* Expenses list */}
            {expState.expenses.length > 0 && (
              <div className="mb-4">
                <p
                  className="text-[11px] tracking-[0.14em] uppercase mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                  }}
                >
                  Expenses
                </p>
                {expState.expenses.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex items-center justify-between py-2"
                    style={{ borderBottom: "1px solid var(--color-border)" }}
                  >
                    <div>
                      <p className="text-[13px] font-medium" style={{ fontFamily: "var(--font-display)" }}>
                        {exp.description}
                      </p>
                      <p className="text-[11px] opacity-40">
                        Paid by {exp.payer}
                      </p>
                    </div>
                    <span
                      className="text-[14px] font-bold"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-gold)",
                      }}
                    >
                      {"€"}{formatCents(exp.amountCents)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Balances */}
            {balances && expState.expenses.length > 0 && (
              <div className="mb-4">
                <p
                  className="text-[11px] tracking-[0.14em] uppercase mb-2"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-muted)",
                    fontWeight: 600,
                  }}
                >
                  Balances
                </p>
                {Array.from(balances.entries()).map(([name, cents]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between py-1.5"
                  >
                    <span className="text-[13px]" style={{ fontFamily: "var(--font-body)" }}>
                      {name}
                    </span>
                    <span
                      className="text-[13px] font-bold"
                      style={{
                        fontFamily: "var(--font-display)",
                        color:
                          cents > 0
                            ? "var(--color-success)"
                            : cents < 0
                              ? "var(--color-error)"
                              : "var(--color-text-muted)",
                      }}
                    >
                      {cents > 0 ? "+" : ""}
                      {"€"}{formatCents(cents)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Add expense form */}
            {addExpForm && expState.members.length >= 2 ? (
              <AddExpenseForm
                members={expState.members}
                onAdd={addExpense}
                onCancel={() => setAddExpForm(false)}
              />
            ) : (
              <button
                onClick={() => setAddExpForm(true)}
                disabled={expState.members.length < 2}
                className="w-full py-2.5 rounded-xl text-[13px] font-bold transition-opacity"
                style={{
                  fontFamily: "var(--font-display)",
                  border: "1px solid var(--color-border-gold)",
                  color: "var(--color-gold)",
                  opacity: expState.members.length < 2 ? 0.3 : 1,
                }}
              >
                {expState.members.length < 2
                  ? "Add at least 2 members first"
                  : "+ Add Expense"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function AddExpenseForm({
  members,
  onAdd,
  onCancel,
}: {
  members: string[];
  onAdd: (e: ExpenseEntry) => void;
  onCancel: () => void;
}) {
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState(members[0]);
  const [participants, setParticipants] = useState<string[]>([...members]);

  const toggleParticipant = (m: string) => {
    setParticipants((prev) =>
      prev.includes(m) ? prev.filter((p) => p !== m) : [...prev, m]
    );
  };

  const submit = () => {
    const euros = parseFloat(amount);
    if (!desc.trim() || isNaN(euros) || euros <= 0 || participants.length === 0)
      return;
    const cents = Math.round(euros * 100);
    onAdd({
      id: Date.now().toString(36),
      description: desc.trim(),
      amountCents: cents,
      payer,
      participants,
      date: new Date().toISOString().slice(0, 10),
    });
  };

  const inputStyle = {
    fontFamily: "var(--font-body)",
    border: "1px solid var(--color-border)",
  } as const;

  return (
    <div className="space-y-3">
      <input
        type="text"
        placeholder="Description (e.g. Dinner)"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="w-full bg-transparent text-sm px-3 py-2 rounded-xl outline-none"
        style={inputStyle}
      />
      <input
        type="number"
        placeholder="Amount (EUR)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        step="0.01"
        min="0"
        className="w-full bg-transparent text-sm px-3 py-2 rounded-xl outline-none"
        style={inputStyle}
      />
      <div>
        <p className="text-[11px] opacity-40 mb-1.5" style={{ fontFamily: "var(--font-body)" }}>
          Paid by
        </p>
        <div className="flex gap-2 flex-wrap">
          {members.map((m) => (
            <button
              key={m}
              onClick={() => setPayer(m)}
              className="px-3 py-1 rounded-full text-[12px] font-medium transition-colors"
              style={{
                background:
                  payer === m ? "var(--color-gold)" : "var(--color-bg-card)",
                color: payer === m ? "var(--color-bg)" : "var(--color-text-secondary)",
                border: `1px solid ${payer === m ? "var(--color-gold)" : "var(--color-border)"}`,
                fontFamily: "var(--font-body)",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-[11px] opacity-40 mb-1.5" style={{ fontFamily: "var(--font-body)" }}>
          Split between
        </p>
        <div className="flex gap-2 flex-wrap">
          {members.map((m) => (
            <button
              key={m}
              onClick={() => toggleParticipant(m)}
              className="px-3 py-1 rounded-full text-[12px] font-medium transition-colors"
              style={{
                background: participants.includes(m)
                  ? "var(--color-gold-muted)"
                  : "var(--color-bg-card)",
                color: participants.includes(m)
                  ? "var(--color-gold)"
                  : "var(--color-text-secondary)",
                border: `1px solid ${participants.includes(m) ? "var(--color-border-gold)" : "var(--color-border)"}`,
                fontFamily: "var(--font-body)",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="flex gap-2 pt-1">
        <button
          onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl text-[13px] font-bold"
          style={{
            fontFamily: "var(--font-display)",
            border: "1px solid var(--color-border)",
            color: "var(--color-text-secondary)",
          }}
        >
          Cancel
        </button>
        <button
          onClick={submit}
          className="flex-1 py-2.5 rounded-xl text-[13px] font-bold"
          style={{
            fontFamily: "var(--font-display)",
            background: "var(--color-gold)",
            color: "var(--color-bg)",
          }}
        >
          Add
        </button>
      </div>
    </div>
  );
}
