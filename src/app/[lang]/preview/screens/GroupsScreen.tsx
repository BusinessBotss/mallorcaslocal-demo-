"use client";

import { useState, useCallback } from "react";
import { TextEffect } from "@/components/motion-primitives/text-effect";
import { AnimatedGroup } from "@/components/motion-primitives/animated-group";
import { InView } from "@/components/motion-primitives/in-view";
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
  const [showPlanner, setShowPlanner] = useState(false);

  return (
    <>
      {/* Groups hero */}
      <div className="relative h-[420px]">
        <img
          src={img("v1774107981/6_iivrjt.png", 960, 840)}
          alt="Group celebrations on the Mediterranean"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.4) 0%, rgba(5,5,5,0.15) 35%, rgba(5,5,5,0.7) 75%, var(--color-bg) 100%)",
          }}
        />
        <div className="absolute bottom-10 left-5 right-5">
          <p
            className="text-[10px] tracking-[0.14em] uppercase mb-3 font-semibold"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
            }}
          >
            Stag / Hen / Birthdays / Corporate
          </p>
          <TextEffect
            per="word"
            preset="fade-in-blur"
            speedReveal={1.1}
            delay={0.15}
            className="text-[40px] leading-[0.98] tracking-[-0.04em]"
            as="h1"
            style={{ fontFamily: "var(--font-display)", fontWeight: 200 }}
          >
            Your perfect weekend starts here
          </TextEffect>
        </div>
      </div>

      <div className="px-5">
        {/* Stag & Hen prominent entry */}
        <div className="py-6">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowPlanner(true)}
              className="relative h-[180px] rounded-2xl overflow-hidden text-left group"
            >
              <img
                src={img("v1774302375/Screenshot_2026-03-23_at_22.45.56_bhplz9.png", 400, 360)}
                alt="Stag party nightlife"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.4) 50%, rgba(201,169,110,0.1) 100%)",
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p
                  className="text-[10px] tracking-[0.14em] uppercase mb-1.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                    fontWeight: 600,
                  }}
                >
                  Popular
                </p>
                <h3
                  className="text-[20px] font-bold tracking-tight leading-tight text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Stag Party
                </h3>
                <p
                  className="text-[11px] opacity-50 mt-0.5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Build your weekend
                </p>
              </div>
            </button>
            <button
              onClick={() => setShowPlanner(true)}
              className="relative h-[180px] rounded-2xl overflow-hidden text-left group"
            >
              <img
                src={img("v1774107981/6_iivrjt.png", 400, 360)}
                alt="Hen party celebration"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-active:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.4) 50%, rgba(201,169,110,0.1) 100%)",
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p
                  className="text-[10px] tracking-[0.14em] uppercase mb-1.5"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                    fontWeight: 600,
                  }}
                >
                  Popular
                </p>
                <h3
                  className="text-[20px] font-bold tracking-tight leading-tight text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Hen Party
                </h3>
                <p
                  className="text-[11px] opacity-50 mt-0.5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Build your weekend
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* How it works */}
        <div className="flex items-start py-6">
          {["Discover", "Select", "Plan", "Request"].map((step, i) => (
            <div key={step} className="flex-1 flex flex-col items-center">
              <div className="flex items-center w-full">
                <div
                  className="h-px flex-1"
                  style={{
                    background: i === 0 ? "transparent" : "var(--color-border-gold)",
                  }}
                />
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] font-bold"
                  style={{
                    fontFamily: "var(--font-display)",
                    background: "var(--color-gold)",
                    color: "var(--color-bg)",
                  }}
                >
                  {i + 1}
                </div>
                <div
                  className="h-px flex-1"
                  style={{
                    background: i === 3 ? "transparent" : "var(--color-border-gold)",
                  }}
                />
              </div>
              <p
                className="text-[11px] font-semibold mt-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {step}
              </p>
            </div>
          ))}
        </div>

        {/* Build Your Weekend planner */}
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
            className="w-full py-4 rounded-2xl text-[14px] font-bold mb-6 transition-transform active:scale-[0.97]"
            style={{
              fontFamily: "var(--font-display)",
              border: "1px solid var(--color-border-gold)",
              color: "var(--color-gold)",
            }}
          >
            Build Your Weekend
          </button>
        )}

        {/* Group activities grid */}
        <SectionHeader label="Activities" />
        <AnimatedGroup
          preset="blur-slide"
          className="grid grid-cols-2 gap-3 pb-6"
        >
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
        </AnimatedGroup>

        {/* More for your group */}
        {groupVenues.length > 6 && (
          <InView
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewOptions={{ once: true, margin: "-40px" }}
          >
            <div className="pt-6">
              <SectionHeader label="More for your group" />
              <div
                className="flex gap-3 overflow-x-auto pb-6"
                style={{ scrollbarWidth: "none" }}
              >
                {groupVenues.slice(6).map((v) => (
                  <div key={v.slug} className="flex-shrink-0 w-[200px]">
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

        {/* WhatsApp Group CTA */}
        <div className="pb-8">
          <WhatsAppCTA
            message="Hi! I'm planning a group trip to Mallorca. Can you help with activities and availability?"
            label="Request Group Package"
          />
        </div>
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
  const [groupType, setGroupType] = useState<GroupType>("stag");
  const [groupSize, setGroupSize] = useState("6");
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
      <div className="px-4 pt-4 pb-3 flex items-center justify-between">
        <h3
          className="text-[16px] font-bold"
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

      <div className="px-4 pb-4 space-y-4">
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
          <div className="grid grid-cols-2 gap-2">
            {groupVenues.map((v) => {
              const isSelected = selected.includes(v.slug);
              return (
                <button
                  key={v.slug}
                  onClick={() => toggleActivity(v.slug)}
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
