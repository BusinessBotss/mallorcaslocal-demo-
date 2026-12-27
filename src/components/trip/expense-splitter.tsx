"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  type ExpenseEntry,
  type ExpenseState,
  calculateBalances,
  formatCents,
} from "@/lib/preview-data";

const STORAGE_KEY = "mal-preview-expenses";

function loadExpenses(): ExpenseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { members: [], expenses: [], currency: "EUR" };
}

function saveExpenses(state: ExpenseState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export function ExpenseSplitter() {
  const [state, setState] = useState<ExpenseState>({
    members: [],
    expenses: [],
    currency: "EUR",
  });
  const [newMember, setNewMember] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState("");
  const [participants, setParticipants] = useState<string[]>([]);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    setState(loadExpenses());
  }, []);

  const persist = useCallback((next: ExpenseState) => {
    setState(next);
    saveExpenses(next);
  }, []);

  const addMember = useCallback(() => {
    const name = newMember.trim();
    if (!name || state.members.includes(name)) return;
    persist({ ...state, members: [...state.members, name] });
    setNewMember("");
  }, [newMember, state, persist]);

  const removeMember = useCallback(
    (name: string) => {
      persist({
        ...state,
        members: state.members.filter((m) => m !== name),
        expenses: state.expenses.filter(
          (e) => e.payer !== name && !e.participants.every((p) => p === name)
        ),
      });
    },
    [state, persist]
  );

  const addExpense = useCallback(() => {
    const cents = Math.round(parseFloat(amount) * 100);
    if (!desc.trim() || isNaN(cents) || cents <= 0 || !payer || participants.length === 0)
      return;
    const entry: ExpenseEntry = {
      id: uid(),
      description: desc.trim(),
      amountCents: cents,
      payer,
      participants: [...participants],
      date: new Date().toISOString().slice(0, 10),
    };
    persist({ ...state, expenses: [...state.expenses, entry] });
    setDesc("");
    setAmount("");
    setPayer("");
    setParticipants([]);
    setShowAdd(false);
  }, [desc, amount, payer, participants, state, persist]);

  const removeExpense = useCallback(
    (id: string) => {
      persist({
        ...state,
        expenses: state.expenses.filter((e) => e.id !== id),
      });
    },
    [state, persist]
  );

  const toggleParticipant = useCallback(
    (name: string) => {
      setParticipants((prev) =>
        prev.includes(name) ? prev.filter((p) => p !== name) : [...prev, name]
      );
    },
    []
  );

  const balances = calculateBalances(state);
  const totalCents = state.expenses.reduce((s, e) => s + e.amountCents, 0);

  const shareSummary = useCallback(async () => {
    const lines = [`Group Expenses Summary`];
    lines.push(`Total: ${formatCents(totalCents)} EUR`);
    lines.push("");
    state.expenses.forEach((e) => {
      lines.push(
        `${e.description}: ${formatCents(e.amountCents)} EUR (paid by ${e.payer})`
      );
    });
    lines.push("");
    lines.push("Balances:");
    balances.forEach((cents, name) => {
      if (cents > 0) lines.push(`  ${name} is owed ${formatCents(cents)} EUR`);
      else if (cents < 0)
        lines.push(`  ${name} owes ${formatCents(Math.abs(cents))} EUR`);
    });
    const text = lines.join("\n");

    if (navigator.share) {
      try {
        await navigator.share({ text });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {}
  }, [state.expenses, balances, totalCents]);

  return (
    <div className="space-y-6">
      {/* Members */}
      <div>
        <p
          className="text-[11px] tracking-[0.14em] uppercase mb-3 opacity-50"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
        >
          Group Members
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          {state.members.map((m) => (
            <span
              key={m}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px]"
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border)",
                fontFamily: "var(--font-body)",
              }}
            >
              {m}
              <button
                onClick={() => removeMember(m)}
                className="opacity-40 hover:opacity-100 transition-opacity"
                aria-label={`Remove ${m}`}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addMember()}
            placeholder="Add member name"
            className="flex-1 px-3 py-2.5 rounded-xl text-[14px] outline-none"
            style={{
              background: "var(--color-bg-card)",
              border: "1px solid var(--color-border)",
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-body)",
            }}
          />
          <button
            onClick={addMember}
            className="px-4 py-2.5 rounded-xl text-[13px] font-bold transition-all active:scale-95"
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

      {/* Expenses list */}
      {state.expenses.length > 0 && (
        <div>
          <p
            className="text-[11px] tracking-[0.14em] uppercase mb-3 opacity-50"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Expenses
          </p>
          <div className="space-y-2">
            {state.expenses.map((e) => (
              <div
                key={e.id}
                className="flex items-center justify-between px-4 py-3 rounded-xl"
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div>
                  <p
                    className="text-[14px] font-medium"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {e.description}
                  </p>
                  <p className="text-[12px] opacity-40" style={{ fontFamily: "var(--font-body)" }}>
                    Paid by {e.payer} &middot; {e.participants.length} participant
                    {e.participants.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="text-[15px] font-bold tabular-nums"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {formatCents(e.amountCents)} EUR
                  </span>
                  <button
                    onClick={() => removeExpense(e.id)}
                    className="opacity-30 hover:opacity-100 transition-opacity"
                    aria-label="Remove expense"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add expense form */}
      {state.members.length >= 2 && (
        <div>
          {!showAdd ? (
            <button
              onClick={() => setShowAdd(true)}
              className="w-full py-3 rounded-xl text-[14px] font-bold transition-all active:scale-[0.97]"
              style={{
                fontFamily: "var(--font-display)",
                background: "transparent",
                color: "var(--color-gold)",
                border: "1px dashed var(--color-border-gold)",
              }}
            >
              + Add Expense
            </button>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-xl overflow-hidden"
                style={{
                  background: "var(--color-bg-elevated)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <div className="p-4 space-y-3">
                  <input
                    type="text"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="What was it for?"
                    className="w-full px-3 py-2.5 rounded-lg text-[14px] outline-none"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-primary)",
                      fontFamily: "var(--font-body)",
                    }}
                  />
                  <input
                    type="number"
                    inputMode="decimal"
                    step="0.01"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount in EUR"
                    className="w-full px-3 py-2.5 rounded-lg text-[14px] outline-none"
                    style={{
                      background: "var(--color-bg-card)",
                      border: "1px solid var(--color-border)",
                      color: "var(--color-text-primary)",
                      fontFamily: "var(--font-body)",
                    }}
                  />
                  <div>
                    <p className="text-[12px] opacity-50 mb-2" style={{ fontFamily: "var(--font-body)" }}>
                      Who paid?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {state.members.map((m) => (
                        <button
                          key={m}
                          onClick={() => setPayer(m)}
                          className="px-3 py-1.5 rounded-full text-[12px] font-medium transition-all"
                          style={{
                            fontFamily: "var(--font-body)",
                            background: payer === m ? "var(--color-gold)" : "var(--color-bg-card)",
                            color: payer === m ? "var(--color-bg)" : "var(--color-text-secondary)",
                            border: `1px solid ${payer === m ? "var(--color-gold)" : "var(--color-border)"}`,
                          }}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[12px] opacity-50 mb-2" style={{ fontFamily: "var(--font-body)" }}>
                      Split between
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {state.members.map((m) => (
                        <button
                          key={m}
                          onClick={() => toggleParticipant(m)}
                          className="px-3 py-1.5 rounded-full text-[12px] font-medium transition-all"
                          style={{
                            fontFamily: "var(--font-body)",
                            background: participants.includes(m)
                              ? "var(--color-gold-muted)"
                              : "var(--color-bg-card)",
                            color: participants.includes(m)
                              ? "var(--color-gold)"
                              : "var(--color-text-secondary)",
                            border: `1px solid ${participants.includes(m) ? "var(--color-border-gold)" : "var(--color-border)"}`,
                          }}
                        >
                          {m}
                        </button>
                      ))}
                      <button
                        onClick={() =>
                          setParticipants(
                            participants.length === state.members.length
                              ? []
                              : [...state.members]
                          )
                        }
                        className="px-3 py-1.5 rounded-full text-[12px] transition-all"
                        style={{
                          fontFamily: "var(--font-body)",
                          color: "var(--color-text-muted)",
                          border: "1px solid var(--color-border)",
                        }}
                      >
                        {participants.length === state.members.length
                          ? "Deselect all"
                          : "Select all"}
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => setShowAdd(false)}
                      className="flex-1 py-2.5 rounded-xl text-[13px] font-medium transition-all"
                      style={{
                        fontFamily: "var(--font-display)",
                        background: "var(--color-bg-card)",
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={addExpense}
                      className="flex-1 py-2.5 rounded-xl text-[13px] font-bold transition-all active:scale-[0.97]"
                      style={{
                        fontFamily: "var(--font-display)",
                        background: "var(--color-gold)",
                        color: "var(--color-bg)",
                        opacity:
                          desc.trim() && amount && payer && participants.length > 0
                            ? 1
                            : 0.4,
                      }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      )}

      {/* Balances */}
      {state.expenses.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p
              className="text-[11px] tracking-[0.14em] uppercase opacity-50"
              style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
            >
              Balances
            </p>
            <p
              className="text-[13px] font-bold tabular-nums"
              style={{ fontFamily: "var(--font-display)", color: "var(--color-gold)" }}
            >
              Total: {formatCents(totalCents)} EUR
            </p>
          </div>
          <div className="space-y-2">
            {Array.from(balances.entries()).map(([name, cents]) => (
              <div
                key={name}
                className="flex items-center justify-between px-4 py-3 rounded-xl"
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <span className="text-[14px]" style={{ fontFamily: "var(--font-body)" }}>
                  {name}
                </span>
                <span
                  className="text-[14px] font-bold tabular-nums"
                  style={{
                    fontFamily: "var(--font-display)",
                    color:
                      cents > 0
                        ? "#4ade80"
                        : cents < 0
                          ? "#f87171"
                          : "var(--color-text-secondary)",
                  }}
                >
                  {cents > 0
                    ? `+${formatCents(cents)} EUR`
                    : cents < 0
                      ? `-${formatCents(Math.abs(cents))} EUR`
                      : "Settled"}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={shareSummary}
            className="w-full mt-4 py-3 rounded-xl text-[14px] font-bold transition-all active:scale-[0.97]"
            style={{
              fontFamily: "var(--font-display)",
              background: shared ? "var(--color-gold-muted)" : "var(--color-bg-card)",
              color: shared ? "var(--color-gold)" : "var(--color-text-primary)",
              border: "1px solid var(--color-border)",
            }}
          >
            {shared ? "Copied to clipboard" : "Share Summary"}
          </button>
        </div>
      )}

      {/* Empty state */}
      {state.members.length === 0 && (
        <p
          className="text-center text-[14px] opacity-30 py-8"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Add at least 2 group members to start splitting expenses
        </p>
      )}
      {state.members.length === 1 && (
        <p
          className="text-center text-[13px] opacity-30 py-4"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Add one more member to start
        </p>
      )}
    </div>
  );
}
