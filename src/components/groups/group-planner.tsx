"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { GROUP_TYPES, getGroupFriendly, img, type PreviewVenue, type GroupType } from "@/lib/preview-data";
import { waLink } from "@/components/preview/types";

export function GroupPlanner() {
  const [step, setStep] = useState(0);
  const [groupType, setGroupType] = useState<GroupType | null>(null);
  const [groupSize, setGroupSize] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const venues = getGroupFriendly();

  const toggleVenue = useCallback((slug: string) => {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const buildMessage = useCallback(() => {
    const typeLabel = GROUP_TYPES.find((g) => g.id === groupType)?.label ?? "Group";
    const venueNames = selected
      .map((s) => venues.find((v) => v.slug === s)?.name)
      .filter(Boolean)
      .join(", ");
    return `Hi! We're planning a ${typeLabel} in Mallorca for ${groupSize || "our"} group.\n\nWe're interested in: ${venueNames || "your recommendations"}\n\nCould you help us plan?`;
  }, [groupType, groupSize, selected, venues]);

  if (sent) {
    return (
      <div className="text-center py-12">
        <div
          className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
          style={{ background: "#25D366" }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3
          className="text-[22px] font-bold tracking-tight mb-2"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Request sent
        </h3>
        <p
          className="text-sm opacity-50 mb-6"
          style={{ fontFamily: "var(--font-body)" }}
        >
          We&apos;ll get back to you on WhatsApp with a custom plan
        </p>
        <button
          onClick={() => {
            setStep(0);
            setGroupType(null);
            setGroupSize("");
            setSelected([]);
            setSent(false);
          }}
          className="text-[13px] font-semibold"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-gold)" }}
        >
          Plan another trip
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Step indicator */}
      <div className="flex gap-2">
        {[0, 1, 2].map((s) => (
          <div
            key={s}
            className="h-1 flex-1 rounded-full transition-colors duration-300"
            style={{
              background: s <= step ? "var(--color-gold)" : "var(--color-border)",
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <h3
              className="text-[20px] font-bold tracking-tight mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What&apos;s the occasion?
            </h3>
            <p className="text-sm opacity-50 mb-5" style={{ fontFamily: "var(--font-body)" }}>
              We&apos;ll tailor recommendations to your group
            </p>
            <div className="grid grid-cols-2 gap-3">
              {GROUP_TYPES.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    setGroupType(g.id);
                    setStep(1);
                  }}
                  className="px-4 py-4 rounded-xl text-left transition-all active:scale-[0.97]"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: groupType === g.id ? "var(--color-gold-muted)" : "var(--color-bg-card)",
                    border: `1px solid ${groupType === g.id ? "var(--color-border-gold)" : "var(--color-border)"}`,
                    color: groupType === g.id ? "var(--color-gold)" : "var(--color-text-primary)",
                  }}
                >
                  <span className="text-[14px] font-bold">{g.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <h3
              className="text-[20px] font-bold tracking-tight mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How many people?
            </h3>
            <p className="text-sm opacity-50 mb-5" style={{ fontFamily: "var(--font-body)" }}>
              Approximate group size helps us recommend the right venues
            </p>
            <input
              type="number"
              inputMode="numeric"
              min="2"
              max="100"
              value={groupSize}
              onChange={(e) => setGroupSize(e.target.value)}
              placeholder="e.g. 12"
              className="w-full px-4 py-3.5 rounded-xl text-[16px] outline-none mb-4"
              style={{
                background: "var(--color-bg-card)",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-primary)",
                fontFamily: "var(--font-body)",
              }}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setStep(0)}
                className="flex-1 py-3 rounded-xl text-[14px] font-medium"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "var(--color-bg-card)",
                  color: "var(--color-text-secondary)",
                }}
              >
                Back
              </button>
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 rounded-xl text-[14px] font-bold transition-all active:scale-[0.97]"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "var(--color-gold)",
                  color: "var(--color-bg)",
                  opacity: groupSize ? 1 : 0.4,
                }}
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <h3
              className="text-[20px] font-bold tracking-tight mb-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Pick activities
            </h3>
            <p className="text-sm opacity-50 mb-5" style={{ fontFamily: "var(--font-body)" }}>
              Select what interests your group &mdash; or skip for our recommendations
            </p>
            <div className="space-y-2 mb-5 max-h-[320px] overflow-y-auto">
              {venues.map((v) => (
                <button
                  key={v.slug}
                  onClick={() => toggleVenue(v.slug)}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all"
                  style={{
                    background: selected.includes(v.slug) ? "var(--color-gold-muted)" : "var(--color-bg-card)",
                    border: `1px solid ${selected.includes(v.slug) ? "var(--color-border-gold)" : "var(--color-border)"}`,
                  }}
                >
                  <img
                    src={img(v.image, 80, 80)}
                    alt={v.name}
                    className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[14px] font-medium truncate"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {v.name}
                    </p>
                    <p className="text-[11px] opacity-40 capitalize" style={{ fontFamily: "var(--font-body)" }}>
                      {v.category.replace("-", " ")}
                    </p>
                  </div>
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: selected.includes(v.slug) ? "var(--color-gold)" : "transparent",
                      border: `2px solid ${selected.includes(v.slug) ? "var(--color-gold)" : "var(--color-border)"}`,
                    }}
                  >
                    {selected.includes(v.slug) && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-bg)" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 rounded-xl text-[14px] font-medium"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "var(--color-bg-card)",
                  color: "var(--color-text-secondary)",
                }}
              >
                Back
              </button>
              <a
                href={waLink(buildMessage())}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setSent(true)}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[14px] font-bold transition-all active:scale-[0.97]"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "#25D366",
                  color: "#fff",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.293 0-4.408-.764-6.108-2.052l-.424-.334-2.635.883.883-2.635-.334-.424A9.935 9.935 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                </svg>
                Send request
              </a>
            </div>
            <p
              className="text-center text-[11px] opacity-30 mt-3"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Availability and pricing confirmed upon response. This is not a confirmed booking.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
