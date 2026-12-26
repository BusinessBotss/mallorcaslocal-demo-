"use client";

import { useState, useCallback } from "react";
import { UsersRound } from "lucide-react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { InView } from "@/components/motion-primitives/in-view";
import StaggeredText from "@/components/react-bits/staggered-text";
import {
  img,
  getGroupFriendly,
  GROUP_TYPES,
  type GroupType,
  type PreviewVenue,
} from "@/lib/preview-data";
import { SectionHeader } from "@/components/preview/SectionHeader";
import { ExperienceCard } from "@/components/preview/ExperienceCard";
import { WhatsAppCTA } from "@/components/preview/WhatsAppCTA";
import type { Tab } from "@/components/preview/types";
import { useDiscovery } from "@/lib/discovery-context";
import { getPhotosByCategory } from "@/data/destination-photos";

const GROUP_CARDS = [
  {
    label: "Stag Party",
    sub: "Nightlife, boats, watersports",
    img: "v1774302375/Screenshot_2026-03-23_at_22.45.56_bhplz9.png",
    alt: "Stag party nightlife",
  },
  {
    label: "Hen Party",
    sub: "Beach clubs, dining, wellness",
    img: "v1774107981/6_iivrjt.png",
    alt: "Hen party celebration",
  },
  {
    label: "Birthday",
    sub: "Sunset boats, restaurants, clubs",
    img: "v1774300396/28_dwfybr.png",
    alt: "Birthday celebration",
  },
  {
    label: "Corporate",
    sub: "Team building, dining, events",
    img: "v1774300388/23_fhkqnz.png",
    alt: "Corporate event",
  },
];

const STEPS = [
  { n: 1, label: "Tell us", desc: "Share your dates, group size and what you're after" },
  { n: 2, label: "We curate", desc: "A tailored itinerary from venues we know personally" },
  { n: 3, label: "You choose", desc: "Adjust anything — add, swap or remove experiences" },
  { n: 4, label: "We confirm", desc: "Reservations, logistics and timing handled for you" },
];

export function GroupsScreen({
  onVenue,
  onTab,
  inTrip,
  toggle,
}: {
  onVenue: (s: string) => void;
  onTab: (t: Tab) => void;
  inTrip: (s: string) => boolean;
  toggle: (s: string) => void;
}) {
  const groupVenues = getGroupFriendly();
  const [missingPhotos, setMissingPhotos] = useState<Set<string>>(() => new Set());
  const [showPlanner, setShowPlanner] = useState(false);

  return (
    <>
      {/* Hero — cinematic */}
      <div className="relative h-[400px] md:h-[500px]">
        <img
          src={img("v1774107981/6_iivrjt.png", 1920, 1040)}
          alt="Sunset boat on the Mediterranean coast"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.35) 0%, rgba(5,5,5,0.08) 30%, rgba(5,5,5,0.6) 65%, var(--color-bg) 100%)",
          }}
        />
        <div className="absolute bottom-8 md:bottom-12 left-5 md:left-12 lg:left-16 right-5 md:right-12 max-w-[720px]">
          <p
            className="text-[10px] tracking-[0.16em] uppercase mb-2.5 font-semibold"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
            }}
          >
            Groups &amp; Celebrations
          </p>
          <StaggeredText
            text="Your perfect weekend starts here"
            segmentBy="words"
            direction="bottom"
            blur
            delay={80}
            duration={0.7}
            staggerDirection="forward"
            className="text-[36px] md:text-[52px] leading-[0.96] tracking-[-0.04em]"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}
          />
          <p
            className="text-[13px] md:text-[15px] mt-4 leading-relaxed max-w-[520px]"
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(255,255,255,0.55)",
            }}
          >
            Stag weekends, hen parties, birthdays — we coordinate with every venue so your group only has to show up.
          </p>
        </div>
      </div>

      <div className="px-5 md:px-12 lg:px-16">
        {/* Group type cards — 2x2 mobile, 4-col desktop */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewOptions={{ once: true, margin: "-40px" }}
        >
          <div className="py-6 md:py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {GROUP_CARDS.map((card) => (
                <button
                  key={card.label}
                  onClick={() => setShowPlanner(true)}
                  aria-label={card.label}
                  className="relative h-[180px] md:h-[220px] rounded-2xl overflow-hidden text-left group"
                >
                  {missingPhotos.has(card.img) ? (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-br from-teal-800 to-stone-900 p-5 text-amber-100"
                    >
                      <UsersRound size={42} strokeWidth={1.25} />
                    </div>
                  ) : (
                    <img
                      src={img(card.img, 500, 440)}
                      alt={card.alt}
                      onError={() => setMissingPhotos((photos) => new Set(photos).add(card.img))}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-active:scale-105"
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.3) 55%, rgba(201,169,110,0.08) 100%)",
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3
                      className="text-[18px] md:text-[20px] font-bold tracking-tight leading-tight text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {card.label}
                    </h3>
                    <p
                      className="text-[11px] opacity-50 mt-0.5 leading-snug"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {card.sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </InView>

        {/* How it works — editorial timeline */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewOptions={{ once: true, margin: "-40px" }}
        >
          <div className="pb-8 md:pb-10">
            <SectionHeader label="Your concierge process" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mt-4 md:mt-5">
              {STEPS.map((s, i) => (
                <div key={s.n}>
                  <div className="flex items-center mb-2 md:mb-3">
                    <div
                      className="w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] md:text-[12px] font-bold"
                      style={{
                        fontFamily: "var(--font-display)",
                        background: "var(--color-gold)",
                        color: "var(--color-bg)",
                      }}
                    >
                      {s.n}
                    </div>
                    {i < 3 && (
                      <div
                        className="hidden md:block h-px flex-1 ml-3"
                        style={{ background: "var(--color-border-gold)" }}
                      />
                    )}
                  </div>
                  <p
                    className="text-[13px] md:text-[15px] font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.label}
                  </p>
                  <p
                    className="text-[11px] md:text-[12px] opacity-50 mt-0.5 md:mt-1 leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </InView>

        {/* Weekend planner */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewOptions={{ once: true, margin: "-40px" }}
        >
          <div className="max-w-[800px] pb-6">
            {showPlanner ? (
              <WeekendPlanner
                groupVenues={groupVenues}
                inTrip={inTrip}
                toggle={toggle}
                onVenue={onVenue}
                onClose={() => setShowPlanner(false)}
              />
            ) : (
              <button
                onClick={() => setShowPlanner(true)}
                className="w-full py-4 rounded-2xl text-[14px] font-bold transition-all hover:border-[var(--color-gold)] active:scale-[0.97]"
                style={{
                  fontFamily: "var(--font-display)",
                  border: "1px solid var(--color-border-gold)",
                  color: "var(--color-gold)",
                }}
              >
                Build Your Weekend
              </button>
            )}
          </div>
        </InView>

        {/* Group activities */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 24 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewOptions={{ once: true, margin: "-40px" }}
        >
          <div>
            <SectionHeader label="Popular with groups" />
            {/* Mobile: 2-col, Desktop: balanced grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 pb-6">
              {groupVenues.slice(0, 6).map((v) => (
                <ExperienceCard
                  key={v.slug}
                  venue={v}
                  aspect="3/4"
                  onTap={() => onVenue(v.slug)}
                  inTrip={inTrip(v.slug)}
                  onToggle={() => toggle(v.slug)}
                />
              ))}
            </div>
          </div>
        </InView>

        {/* More activities — horizontal scroll */}
        {groupVenues.length > 6 && (
          <InView
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewOptions={{ once: true, margin: "-40px" }}
          >
            <div className="pb-6">
              <SectionHeader label="Also worth considering" />
              <div
                className="flex gap-3 md:gap-4 overflow-x-auto pb-4"
                style={{ scrollbarWidth: "none" }}
              >
                {groupVenues.slice(6).map((v) => (
                  <div
                    key={v.slug}
                    className="flex-shrink-0 w-[200px] md:w-[240px]"
                  >
                    <ExperienceCard
                      venue={v}
                      aspect="4/5"
                      compact
                      onTap={() => onVenue(v.slug)}
                      inTrip={inTrip(v.slug)}
                      onToggle={() => toggle(v.slug)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </InView>
        )}

        {/* Destination photography — group-relevant scenes */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          viewOptions={{ once: true, margin: "-40px" }}
        >
          <div className="pb-6">
            <SectionHeader label="The setting" />
            <div
              className="flex gap-3 overflow-x-auto pb-3"
              style={{ scrollbarWidth: "none", scrollSnapType: "x mandatory" }}
            >
              {getPhotosByCategory("sailing")
                .concat(getPhotosByCategory("beach").slice(0, 2))
                .map((photo) => (
                  <div
                    key={photo.id}
                    className="flex-shrink-0 w-[280px] md:w-[340px] relative h-[180px] md:h-[220px] rounded-2xl overflow-hidden"
                    style={{ scrollSnapAlign: "start" }}
                  >
                    <img
                      src={`${photo.originalUrl.replace("/upload/", "/upload/w_680,h_440,c_fill,q_auto,f_auto/")}`}
                      alt={photo.alt.en}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)",
                      }}
                    />
                    <div className="absolute bottom-3 left-3">
                      <p
                        className="text-[12px] font-bold text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {photo.title}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </InView>

        {/* WhatsApp CTA */}
        <InView
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          viewOptions={{ once: true, margin: "-20px" }}
        >
          <div className="pb-8 max-w-[600px]">
            <WhatsAppCTA
              message="Hi! I'm planning a group trip to Mallorca. Can you help with activities and availability?"
              label="Request Group Package"
            />
          </div>
        </InView>
      </div>
    </>
  );
}

function WeekendPlanner({
  groupVenues,
  inTrip,
  toggle,
  onVenue,
  onClose,
}: {
  groupVenues: PreviewVenue[];
  inTrip: (s: string) => boolean;
  toggle: (s: string) => void;
  onVenue: (s: string) => void;
  onClose: () => void;
}) {
  const discovery = useDiscovery();
  const groupType = (discovery.groupType || "stag") as GroupType;
  const groupSize = discovery.guestCount || "6";
  const setGroupType = (t: GroupType) => discovery.setGroupType(t);
  const setGroupSize = (s: string) => discovery.setGuestCount(s);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleActivity = useCallback(
    (slug: string) => {
      setSelected((prev) =>
        prev.includes(slug)
          ? prev.filter((s) => s !== slug)
          : [...prev, slug]
      );
    },
    []
  );

  const selectedVenues = selected
    .map((s) => groupVenues.find((v) => v.slug === s))
    .filter(Boolean) as PreviewVenue[];

  const whatsappMsg =
    `Hi! I'm planning a ${GROUP_TYPES.find((g) => g.id === groupType)?.label ?? "group trip"} in Mallorca.\n\n` +
    `Group size: ${groupSize} people\n\n` +
    (selectedVenues.length > 0
      ? "Activities we're interested in:\n" +
        selectedVenues.map((v, i) => `${i + 1}. ${v.name}`).join("\n") +
        "\n\n"
      : "") +
    "Please help us plan the perfect weekend!";

  return (
    <div
      className="rounded-2xl mb-6 overflow-hidden"
      style={{
        background: "var(--color-bg-elevated)",
        border: "1px solid var(--color-border-gold)",
      }}
    >
      <div className="px-4 md:px-6 pt-4 pb-3 flex items-center justify-between">
        <h3
          className="text-[16px] md:text-[18px] font-bold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Build Your Weekend
        </h3>
        <button
          onClick={onClose}
          className="p-1 opacity-40 hover:opacity-70 transition-opacity"
          aria-label="Close planner"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="px-4 md:px-6 pb-4 space-y-4">
        {/* Group type */}
        <div>
          <p
            className="text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-muted)",
              fontWeight: 600,
            }}
          >
            What type of trip?
          </p>
          <div className="flex gap-2 flex-wrap">
            {GROUP_TYPES.map((g) => (
              <button
                key={g.id}
                onClick={() => setGroupType(g.id)}
                aria-pressed={groupType === g.id}
                className="px-3 py-1.5 rounded-full text-[12px] font-semibold transition-colors"
                style={{
                  fontFamily: "var(--font-display)",
                  background:
                    groupType === g.id
                      ? "var(--color-gold)"
                      : "var(--color-bg-card)",
                  color:
                    groupType === g.id
                      ? "var(--color-bg)"
                      : "var(--color-text-secondary)",
                  border: `1px solid ${groupType === g.id ? "var(--color-gold)" : "var(--color-border)"}`,
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Group size */}
        <div>
          <p
            className="text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-muted)",
              fontWeight: 600,
            }}
          >
            Group size
          </p>
          <div className="flex gap-2">
            {["4", "6", "8", "10", "15", "20+"].map((s) => (
              <button
                key={s}
                onClick={() => setGroupSize(s)}
                aria-label={`Group size ${s}`}
                aria-pressed={groupSize === s}
                className="flex-1 py-2 rounded-xl text-[13px] font-semibold transition-colors"
                style={{
                  fontFamily: "var(--font-display)",
                  background:
                    groupSize === s
                      ? "var(--color-gold)"
                      : "var(--color-bg-card)",
                  color:
                    groupSize === s
                      ? "var(--color-bg)"
                      : "var(--color-text-secondary)",
                  border: `1px solid ${groupSize === s ? "var(--color-gold)" : "var(--color-border)"}`,
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Select activities */}
        <div>
          <p
            className="text-[11px] tracking-[0.14em] uppercase mb-2"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text-muted)",
              fontWeight: 600,
            }}
          >
            Select activities
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {groupVenues.map((v) => {
              const isSelected = selected.includes(v.slug);
              return (
                <button
                  key={v.slug}
                  onClick={() => toggleActivity(v.slug)}
                  aria-pressed={selected.includes(v.slug)}
                  aria-label={`${selected.includes(v.slug) ? "Remove" : "Add"} ${v.name}`}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl text-left transition-colors"
                  style={{
                    background: isSelected
                      ? "var(--color-gold-muted)"
                      : "var(--color-bg-card)",
                    border: `1px solid ${isSelected ? "var(--color-border-gold)" : "var(--color-border)"}`,
                  }}
                >
                  <img
                    src={img(v.image, 80, 80)}
                    alt={v.name}
                    className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                  />
                  <span
                    className="text-[11px] font-semibold leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {v.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <WhatsAppCTA
          message={whatsappMsg}
          label={`Request ${GROUP_TYPES.find((g) => g.id === groupType)?.label ?? "Group"} Package`}
          disclaimer="We'll create a custom itinerary for your group. Pricing confirmed upon response."
        />
      </div>
    </div>
  );
}
