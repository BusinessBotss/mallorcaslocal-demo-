"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { img, type PreviewVenue } from "@/lib/preview-data";
import { waLink } from "./types";

const CATEGORY_LABELS: Record<string, string> = {
  "food-drinks": "Food & Drinks",
  "beach-clubs": "Beach & Sea",
  nightlife: "Nightlife",
  experiences: "Experiences",
};

export function VenueSheet({
  venue,
  inTrip,
  onToggle,
  onClose,
}: {
  venue: PreviewVenue;
  inTrip: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    sheetRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-end md:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label={venue.name}
      ref={sheetRef}
      tabIndex={-1}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
      />
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        className="relative w-full max-w-[480px] md:max-w-[560px] max-h-[88vh] overflow-y-auto rounded-t-[22px] md:rounded-[22px]"
        style={{
          background: "var(--color-bg-elevated)",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.4)",
        }}
      >
        <div
          className="sticky top-0 z-10 pt-2.5 pb-1 flex justify-center"
          style={{ background: "var(--color-bg-elevated)" }}
        >
          <div
            className="w-9 h-1 rounded-full"
            style={{ background: "rgba(255,255,255,0.15)" }}
          />
        </div>

        {/* Hero image with gradient */}
        <div className="relative h-[300px] md:h-[320px]">
          <img
            src={img(venue.image, 960, 640)}
            alt={venue.name}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, var(--color-bg-elevated) 0%, rgba(20,20,20,0.2) 50%, transparent 100%)",
            }}
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-90"
            style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(12px)",
            }}
            aria-label="Close"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth="2.5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span
              className="px-3 py-1.5 rounded-full text-[10px] tracking-[0.08em] uppercase font-semibold"
              style={{
                fontFamily: "var(--font-display)",
                background: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(12px)",
                color: "var(--color-gold)",
                border: "1px solid rgba(201,169,110,0.2)",
              }}
            >
              {CATEGORY_LABELS[venue.category] ?? venue.category}
            </span>
          </div>
        </div>

        <div className="px-5 md:px-6 pb-8 -mt-6 relative">
          {/* Status badges */}
          <div className="flex items-center gap-2.5 mb-4">
            <span
              className="inline-flex text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full"
              style={{
                fontFamily: "var(--font-display)",
                background: "var(--color-gold-muted)",
                color: "var(--color-gold)",
              }}
            >
              On request
            </span>
            {venue.groupFriendly && (
              <span
                className="inline-flex text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "var(--color-bg-card)",
                  color: "var(--color-text-muted)",
                  border: "1px solid var(--color-border)",
                }}
              >
                Group friendly
              </span>
            )}
          </div>

          {/* Venue name — editorial weight contrast */}
          <p
            className="text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-muted)",
              fontWeight: 500,
            }}
          >
            {venue.location}
          </p>
          <h2
            className="text-[30px] md:text-[34px] tracking-[-0.03em] leading-[1.05] mb-2"
            style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
          >
            {venue.name}
          </h2>
          <p
            className="text-[14px] mb-5"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              color: "var(--color-gold)",
            }}
          >
            {venue.tagline}
          </p>

          <p
            className="text-[15px] leading-[1.65] mb-6"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-secondary)",
              fontWeight: 300,
            }}
          >
            {venue.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {venue.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-[11px] font-medium capitalize"
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                  color: "var(--color-text-secondary)",
                  fontFamily: "var(--font-body)",
                }}
              >
                {tag.replace("-", " ")}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <button
              onClick={onToggle}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl text-[14px] font-bold transition-all duration-200 active:scale-[0.97]"
              style={{
                fontFamily: "var(--font-display)",
                background: inTrip ? "transparent" : "var(--color-gold)",
                color: inTrip ? "var(--color-gold)" : "var(--color-bg)",
                border: inTrip
                  ? "1px solid var(--color-border-gold)"
                  : "1px solid var(--color-gold)",
              }}
            >
              {inTrip ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  In My Trip
                </>
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add to Trip
                </>
              )}
            </button>
            <a
              href={waLink(`Hi! I'd like to know about ${venue.name}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-14 h-14 rounded-2xl transition-transform active:scale-[0.97]"
              style={{ background: "#25D366" }}
              aria-label="Ask via WhatsApp"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.293 0-4.408-.764-6.108-2.052l-.424-.334-2.635.883.883-2.635-.334-.424A9.935 9.935 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
              </svg>
            </a>
          </div>

          {/* Disclaimer */}
          <p
            className="text-center text-[11px] mt-4"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-muted)",
              fontWeight: 300,
            }}
          >
            Availability and pricing confirmed upon response
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
