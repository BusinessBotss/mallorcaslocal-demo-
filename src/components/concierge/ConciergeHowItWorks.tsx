"use client";

import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ScrollStack, type ScrollStackItem } from "@/components/react-bits/scroll-stack";
import { InView } from "@/components/motion-primitives/in-view";
import { conciergeImg, CONCIERGE_GALLERY } from "@/data/concierge-gallery";

interface ConciergeHowItWorksProps {
  lang: Locale;
  dict: Dictionary;
}

const STEP_IMAGES = ["cg-036", "cg-082", "cg-033"];

export function ConciergeHowItWorks({ lang, dict }: ConciergeHowItWorksProps) {
  const c = dict.concierge;

  const steps: ScrollStackItem[] = [
    {
      eyebrow: "01",
      title: c.step1Title,
      body: c.step1Desc,
      image: conciergeImg(
        CONCIERGE_GALLERY.find((i) => i.id === STEP_IMAGES[0])?.publicId ?? "",
        1200
      ),
      alt: c.step1Title,
      accent: "var(--color-gold)",
    },
    {
      eyebrow: "02",
      title: c.step2Title,
      body: c.step2Desc,
      image: conciergeImg(
        CONCIERGE_GALLERY.find((i) => i.id === STEP_IMAGES[1])?.publicId ?? "",
        1200
      ),
      alt: c.step2Title,
      accent: "var(--color-gold)",
    },
    {
      eyebrow: "03",
      title: c.step3Title,
      body: c.step3Desc,
      image: conciergeImg(
        CONCIERGE_GALLERY.find((i) => i.id === STEP_IMAGES[2])?.publicId ?? "",
        1200
      ),
      alt: c.step3Title,
      accent: "var(--color-gold)",
    },
  ];

  return (
    <section className="py-[var(--section-gap)] md:py-[var(--section-gap-lg)] px-[var(--gutter)]">
      <div className="max-w-6xl mx-auto">
        <InView
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewOptions={{ once: true, margin: "-100px" }}
        >
          <div className="text-center mb-12 md:mb-16">
            <p className="text-[var(--text-xs)] tracking-[0.3em] uppercase text-[var(--color-gold)] mb-4 font-medium">
              {c.howItWorks}
            </p>
          </div>
        </InView>

        <ScrollStack
          items={steps}
          variant="fade"
          cardWidth={800}
          cardHeight={500}
          borderRadius={20}
          scrollLength={3}
          showCounter
          theme="dark"
          caption="overlay"
          titleFont="var(--font-display)"
        />
      </div>
    </section>
  );
}
