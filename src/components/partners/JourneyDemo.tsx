"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { img, VENUES, type PreviewVenue } from "@/lib/preview-data";

const DEMO_STEPS = [
  { n: 1, label: "Browse", desc: "Visitors discover venues by category" },
  { n: 2, label: "Select", desc: "They tap to explore your venue" },
  { n: 3, label: "Save", desc: "Added to their trip plan" },
  { n: 4, label: "Request", desc: "Sent to concierge via WhatsApp" },
] as const;

const DEMO_VENUES = VENUES.filter((v) => v.featured).slice(0, 3);

export function JourneyDemo() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [saved, setSaved] = useState<string[]>([]);

  const handleVenueClick = (slug: string) => {
    setSelected(slug);
    if (step === 0) setStep(1);
  };

  const handleSave = (slug: string) => {
    setSaved((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
    if (step < 2) setStep(2);
  };

  const handleRequest = () => {
    if (step < 3) setStep(3);
  };

  const reset = () => {
    setStep(0);
    setSelected(null);
    setSaved([]);
  };

  const selectedVenue = selected
    ? VENUES.find((v) => v.slug === selected)
    : null;

  return (
    <div>
      {/* Step indicator */}
      <div className="flex gap-1 mb-6">
        {DEMO_STEPS.map((s, i) => (
          <div key={s.n} className="flex-1">
            <div
              className="h-1 rounded-full transition-all duration-500"
              style={{
                background:
                  i <= step ? "var(--color-gold)" : "var(--color-border)",
              }}
            />
            <p
              className="text-[10px] mt-2 tracking-[0.08em] uppercase transition-colors duration-300"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                color:
                  i <= step
                    ? "var(--color-gold)"
                    : "var(--color-text-muted)",
              }}
            >
              {s.label}
            </p>
            <p
              className="text-[10px] mt-0.5 leading-snug hidden md:block"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-muted)",
                fontWeight: 300,
              }}
            >
              {s.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive phone frame */}
      <div
        className="relative mx-auto rounded-[24px] overflow-hidden max-w-[320px]"
        style={{
          background: "var(--color-bg)",
          border: "1px solid var(--color-border)",
          aspectRatio: "9/16",
          maxHeight: "480px",
        }}
      >
        <AnimatePresence mode="wait">
          {step < 2 && !selectedVenue ? (
            <motion.div
              key="browse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="p-4 h-full overflow-hidden"
            >
              <p
                className="text-[9px] tracking-[0.14em] uppercase mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                  fontWeight: 600,
                }}
              >
                Featured
              </p>
              <div className="space-y-2.5">
                {DEMO_VENUES.map((v) => (
                  <DemoCard
                    key={v.slug}
                    venue={v}
                    saved={saved.includes(v.slug)}
                    onTap={() => handleVenueClick(v.slug)}
                    onSave={() => handleSave(v.slug)}
                  />
                ))}
              </div>
            </motion.div>
          ) : step < 3 && selectedVenue ? (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full overflow-hidden"
            >
              <div className="relative h-[45%]">
                <img
                  src={img(selectedVenue.image, 400, 300)}
                  alt={selectedVenue.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, var(--color-bg) 0%, transparent 60%)",
                  }}
                />
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Go back to venue list"
                  className="absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center"
                  style={{ background: "rgba(0,0,0,0.4)" }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.5"
                  >
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                </button>
              </div>
              <div className="px-4 -mt-4 relative">
                <span
                  className="text-[8px] tracking-[0.1em] uppercase font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "var(--color-gold-muted)",
                    color: "var(--color-gold)",
                  }}
                >
                  On request
                </span>
                <h3
                  className="text-[18px] font-bold mt-2 tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selectedVenue.name}
                </h3>
                <p
                  className="text-[10px] opacity-50 mt-0.5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {selectedVenue.tagline}
                </p>
                <p
                  className="text-[10px] leading-relaxed opacity-60 mt-2.5"
                  style={{ fontFamily: "var(--font-body)", fontWeight: 300 }}
                >
                  {selectedVenue.description.slice(0, 120)}...
                </p>
                <button
                  onClick={() => handleSave(selectedVenue.slug)}
                  className="w-full mt-3 py-2 rounded-xl text-[11px] font-bold transition-all active:scale-[0.97]"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: saved.includes(selectedVenue.slug)
                      ? "transparent"
                      : "var(--color-gold)",
                    color: saved.includes(selectedVenue.slug)
                      ? "var(--color-gold)"
                      : "var(--color-bg)",
                    border: `1px solid ${saved.includes(selectedVenue.slug) ? "var(--color-border-gold)" : "var(--color-gold)"}`,
                  }}
                >
                  {saved.includes(selectedVenue.slug)
                    ? "Saved to Trip"
                    : "Add to Trip"}
                </button>
              </div>
            </motion.div>
          ) : step >= 2 ? (
            <motion.div
              key="request"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-4 h-full flex flex-col"
            >
              <p
                className="text-[9px] tracking-[0.14em] uppercase mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                  fontWeight: 600,
                }}
              >
                My Trip
              </p>
              <div className="flex-1 overflow-hidden">
                {saved.length > 0 ? (
                  <div className="space-y-2">
                    {saved.map((slug) => {
                      const v = VENUES.find((x) => x.slug === slug);
                      if (!v) return null;
                      return (
                        <div
                          key={slug}
                          className="flex items-center gap-2.5 p-2 rounded-xl"
                          style={{
                            background: "var(--color-bg-elevated)",
                            border: "1px solid var(--color-border)",
                          }}
                        >
                          <img
                            src={img(v.image, 60, 60)}
                            alt={v.name}
                            className="w-8 h-8 rounded-lg object-cover"
                          />
                          <div className="flex-1 min-w-0">
                            <p
                              className="text-[11px] font-bold truncate"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              {v.name}
                            </p>
                          </div>
                          <span
                            className="text-[8px] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded-full flex-shrink-0"
                            style={{
                              fontFamily: "var(--font-display)",
                              background: "var(--color-gold-muted)",
                              color: "var(--color-gold)",
                            }}
                          >
                            Saved
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p
                    className="text-[11px] opacity-40 text-center pt-8"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    Tap venues above to add them
                  </p>
                )}
              </div>
              {saved.length > 0 && (
                <button
                  onClick={handleRequest}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-bold transition-transform active:scale-[0.97]"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: step >= 3 ? "var(--color-gold-muted)" : "#25D366",
                    color: step >= 3 ? "var(--color-gold)" : "#fff",
                    border:
                      step >= 3
                        ? "1px solid var(--color-border-gold)"
                        : "none",
                  }}
                >
                  {step >= 3 ? (
                    "Request Sent"
                  ) : (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.293 0-4.408-.764-6.108-2.052l-.424-.334-2.635.883.883-2.635-.334-.424A9.935 9.935 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                      </svg>
                      Request via WhatsApp
                    </>
                  )}
                </button>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Interaction hint + reset */}
      <div className="flex items-center justify-between mt-4">
        <p
          className="text-[11px]"
          style={{
            color: "var(--color-text-muted)",
            fontFamily: "var(--font-body)",
            fontStyle: "italic",
            fontWeight: 300,
          }}
        >
          {step === 0
            ? "Tap a venue to begin the demo"
            : step === 3
              ? "Complete journey — from discovery to request"
              : "Continue interacting to see the full journey"}
        </p>
        {step > 0 && (
          <button
            onClick={reset}
            className="text-[11px] font-semibold"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
            }}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}

function DemoCard({
  venue,
  saved,
  onTap,
  onSave,
}: {
  venue: PreviewVenue;
  saved: boolean;
  onTap: () => void;
  onSave: () => void;
}) {
  return (
    <div
      className="relative rounded-xl overflow-hidden group h-[100px]"
      style={{ cursor: "pointer" }}
    >
      <div onClick={onTap} className="absolute inset-0">
        <img
          src={img(venue.image, 400, 200)}
          alt={venue.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)",
          }}
        />
      </div>
      <div className="absolute bottom-3 left-3 right-10" onClick={onTap}>
        <p
          className="text-[12px] font-bold text-white tracking-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {venue.name}
        </p>
        <p
          className="text-[9px] opacity-50 mt-0.5"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {venue.tagline}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onSave();
        }}
        aria-label={saved ? `Remove ${venue.name} from trip` : `Save ${venue.name} to trip`}
        className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center transition-all"
        style={{
          background: saved ? "var(--color-gold)" : "rgba(0,0,0,0.4)",
        }}
      >
        <svg
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill={saved ? "var(--color-bg)" : "none"}
          stroke={saved ? "var(--color-bg)" : "#fff"}
          strokeWidth="2.5"
        >
          {saved ? (
            <path d="M20 6L9 17l-5-5" />
          ) : (
            <path d="M12 5v14M5 12h14" />
          )}
        </svg>
      </button>
    </div>
  );
}
