import { Metadata } from "next";
import { CLOUDINARY_BASE, WHATSAPP_BASE_URL, SITE_NAME } from "@/lib/constants";
import { VENUES, img } from "@/lib/preview-data";
import { JourneyDemo } from "@/components/partners/JourneyDemo";

export const metadata: Metadata = {
  title: `Partner with ${SITE_NAME} — Reach International Visitors`,
  description:
    "Join Mallorca as Local and connect your business with curated international visitors looking for authentic Mediterranean experiences.",
};

const CATEGORY_LABELS: Record<string, string> = {
  "food-drinks": "Food & Drinks",
  "beach-clubs": "Beach Clubs",
  nightlife: "Nightlife",
  experiences: "Experiences",
};

function cl(publicId: string, w = 800, h?: number): string {
  const t = h
    ? `w_${w},h_${h},c_fill,q_auto,f_auto`
    : `w_${w},q_auto,f_auto`;
  return `${CLOUDINARY_BASE}/${t}/${publicId}`;
}

const WA_SVG = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const PARTNER_WA = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hi! I'm interested in partnering with Mallorca as Local. I'd like to learn more about listing my venue.")}`;

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const demoVenue = VENUES[0];
  const venuesByCategory = Object.entries(
    VENUES.reduce(
      (acc, v) => {
        (acc[v.category] ??= []).push(v);
        return acc;
      },
      {} as Record<string, typeof VENUES>
    )
  );

  return (
    <div
      className="min-h-dvh"
      style={{
        background: "var(--color-bg)",
        fontFamily: "var(--font-body)",
      }}
    >
      <a
        href="#partners-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
        style={{ background: "var(--color-gold)", color: "var(--color-bg)", fontFamily: "var(--font-display)" }}
      >
        Skip to content
      </a>
      {/* ── Hero: cinematic photo with editorial overlay ── */}
      <section className="relative h-[520px] md:h-[600px] overflow-hidden">
        <img
          src={cl("v1774300388/23_fhkqnz.png", 1920, 1080)}
          alt="Mediterranean venue terrace"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,5,5,0.5) 0%, rgba(5,5,5,0.2) 30%, rgba(5,5,5,0.7) 70%, var(--color-bg) 100%)",
          }}
        />
        <div className="absolute bottom-10 md:bottom-16 left-5 md:left-12 lg:left-16 right-5 md:right-12 max-w-[760px]">
          <p
            className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-3"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Partnership Programme
          </p>
          <h1
            className="text-[34px] md:text-[52px] lg:text-[60px] leading-[1.02] tracking-[-0.03em] mb-4 md:mb-5"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 200,
            }}
          >
            Put your venue in front of
            <br className="hidden md:block" />
            <span style={{ fontWeight: 800 }}>international visitors</span>
          </h1>
          <p
            className="text-[15px] md:text-[17px] leading-relaxed max-w-[520px] mb-8"
            style={{
              fontWeight: 300,
              color: "var(--color-text-secondary)",
            }}
          >
            A curated platform in seven languages. No listing fees. Every booking
            confirmed on request via WhatsApp.
          </p>
          <a
            href={PARTNER_WA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[14px] font-semibold transition-all duration-300 hover:scale-[1.02]"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--color-gold)",
              color: "var(--color-bg)",
            }}
          >
            {WA_SVG}
            Start a Conversation
          </a>
        </div>
      </section>

      {/* ── Stats ribbon ── */}
      <section
        id="partners-content"
        className="border-y"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <div className="flex flex-wrap">
            {[
              { value: "7", label: "Languages" },
              { value: `${VENUES.length}`, label: "Curated Venues" },
              { value: "5", label: "Group Types" },
              { value: "24/7", label: "WhatsApp Concierge" },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="w-1/2 md:w-1/4 py-7 md:py-9 text-center"
                style={{
                  borderRight: i % 2 === 0 ? "1px solid var(--color-border)" : i < 2 ? "none" : undefined,
                  borderBottom: i < 2 ? "1px solid var(--color-border)" : undefined,
                }}
              >
                <p
                  className="text-[28px] md:text-[36px] font-bold tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                  }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[11px] md:text-[12px] mt-0.5 tracking-[0.12em] uppercase"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text-muted)",
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How customers see your venue ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <div className="md:grid md:grid-cols-2 md:gap-12 lg:gap-16 items-center">
            {/* Demo card */}
            <div className="relative mb-8 md:mb-0">
              <div className="relative rounded-[20px] overflow-hidden aspect-[4/5] max-w-[400px] mx-auto md:mx-0">
                <img
                  src={cl(demoVenue.image, 600, 750)}
                  alt={`${demoVenue.name} — example listing`}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.15) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute top-4 right-4">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] tracking-[0.1em] uppercase font-semibold"
                    style={{
                      fontFamily: "var(--font-display)",
                      background: "rgba(201,169,110,0.9)",
                      color: "var(--color-bg)",
                    }}
                  >
                    On request
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <p
                    className="text-[10px] tracking-[0.14em] uppercase mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-gold)",
                      fontWeight: 500,
                    }}
                  >
                    {demoVenue.location}
                  </p>
                  <h3
                    className="text-[22px] md:text-[26px] font-bold tracking-tight leading-snug"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {demoVenue.name}
                  </h3>
                  <p
                    className="text-[13px] mt-1.5 leading-relaxed"
                    style={{
                      fontWeight: 300,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    {demoVenue.tagline}
                  </p>
                  <div className="flex gap-1.5 mt-3 flex-wrap">
                    {demoVenue.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[10px]"
                        style={{
                          background: "rgba(255,255,255,0.08)",
                          color: "var(--color-text-secondary)",
                          fontFamily: "var(--font-display)",
                          fontWeight: 500,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p
                className="mt-3 text-center md:text-left text-[11px] italic"
                style={{ color: "var(--color-text-muted)" }}
              >
                Demonstration listing — this is how your venue could appear
              </p>
            </div>

            {/* Editorial text */}
            <div>
              <p
                className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                  fontWeight: 600,
                }}
              >
                How Customers See You
              </p>
              <h2
                className="text-[26px] md:text-[36px] leading-[1.1] tracking-[-0.02em] mb-5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                }}
              >
                Not a directory listing.
                <br />
                A curated experience.
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Professional photography",
                    text: "We visit your venue, capture what makes it unique, and present it at its best.",
                  },
                  {
                    title: "Seven language translations",
                    text: "English, Spanish, German, French, Italian, Arabic and Russian. Each visitor reads your listing in their language.",
                  },
                  {
                    title: "On-request model",
                    text: "No public pricing, no unverified availability. Every inquiry comes through personal WhatsApp concierge.",
                  },
                  {
                    title: "Brand control",
                    text: "You approve every photo, description and offer before it goes live.",
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <h3
                      className="text-[14px] font-bold mb-0.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-[13px] leading-relaxed"
                      style={{
                        fontWeight: 300,
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Customer Journey — Interactive Demo ── */}
      <section
        className="py-14 md:py-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(201,169,110,0.03) 0%, transparent 100%)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            The Customer Journey
          </p>
          <h2
            className="text-[26px] md:text-[36px] leading-[1.1] tracking-[-0.02em] mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
            }}
          >
            From discovery to booking —
            <br />
            every step on request
          </h2>
          <p
            className="text-[14px] md:text-[15px] mb-10 md:mb-14 max-w-[520px] leading-relaxed"
            style={{
              fontWeight: 300,
              color: "var(--color-text-secondary)",
            }}
          >
            See exactly how visitors experience your venue on our platform. Try the interactive demo below.
          </p>

          <div className="md:grid md:grid-cols-[1fr_380px] md:gap-12 lg:gap-16 items-start">
            {/* Left: step descriptions */}
            <div>
              {/* Mobile: compact steps above demo */}
              <div className="md:hidden grid grid-cols-2 gap-4 mb-8">
                {[
                  {
                    n: "01",
                    title: "Discover",
                    desc: "Visitors browse curated experiences by category, mood or group type.",
                  },
                  {
                    n: "02",
                    title: "Explore",
                    desc: "Photography and descriptions help them imagine the experience.",
                  },
                  {
                    n: "03",
                    title: "Add to trip",
                    desc: "Saved to their personalised trip plan alongside other experiences.",
                  },
                  {
                    n: "04",
                    title: "WhatsApp Request",
                    desc: "One tap sends the plan to our concierge. We coordinate with you.",
                  },
                ].map((step) => (
                  <div key={step.n}>
                    <p
                      className="text-[24px] font-bold tracking-tight leading-none mb-1.5"
                      style={{
                        fontFamily: "var(--font-display)",
                        WebkitTextStroke: "1px var(--color-gold)",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {step.n}
                    </p>
                    <h3
                      className="text-[13px] font-bold mb-0.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {step.title}
                    </h3>
                    <p
                      className="text-[11px] leading-relaxed"
                      style={{
                        fontWeight: 300,
                        color: "var(--color-text-secondary)",
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop: expanded steps */}
              <div className="hidden md:block space-y-8">
                {[
                  {
                    n: "01",
                    title: "Discover",
                    desc: "Visitors browse curated experiences by category, mood or group type — in their own language. Your venue appears alongside Magaluf's best.",
                  },
                  {
                    n: "02",
                    title: "Explore",
                    desc: "Professional photography, descriptions and tags help visitors imagine the experience before they even ask. First impressions that convert.",
                  },
                  {
                    n: "03",
                    title: "Add to trip",
                    desc: "Visitors save your venue to their personalised trip plan alongside other Mallorca experiences. Building intent before contact.",
                  },
                  {
                    n: "04",
                    title: "Request via WhatsApp",
                    desc: "One tap sends their complete plan to our concierge. We coordinate with you, confirm availability and handle the details.",
                  },
                ].map((step, i) => (
                  <div key={step.n} className="flex gap-5">
                    <div className="flex flex-col items-center flex-shrink-0">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold"
                        style={{
                          fontFamily: "var(--font-display)",
                          background: "var(--color-gold)",
                          color: "var(--color-bg)",
                        }}
                      >
                        {step.n}
                      </div>
                      {i < 3 && (
                        <div
                          className="w-px flex-1 mt-3"
                          style={{ background: "var(--color-border-gold)" }}
                        />
                      )}
                    </div>
                    <div className="pb-2">
                      <h3
                        className="text-[16px] font-bold mb-1.5"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="text-[13px] leading-relaxed"
                        style={{
                          fontWeight: 300,
                          color: "var(--color-text-secondary)",
                        }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: interactive demo */}
            <div>
              <JourneyDemo />
              <p
                className="mt-3 text-[11px] text-center italic"
                style={{ color: "var(--color-text-muted)" }}
              >
                Interactive demonstration — try it yourself
              </p>
            </div>
          </div>

          <p
            className="mt-10 text-[12px] text-center md:text-left"
            style={{ color: "var(--color-text-muted)", fontStyle: "italic" }}
          >
            All bookings are confirmed on request. No public pricing, no
            automated checkout.
          </p>
        </div>
      </section>

      {/* ── Category showcase with photography ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Where Your Venue Fits
          </p>
          <h2
            className="text-[26px] md:text-[36px] leading-[1.1] tracking-[-0.02em] mb-10 md:mb-14"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
            }}
          >
            Four curated categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {venuesByCategory.map(([catId, catVenues]) => {
              const label = CATEGORY_LABELS[catId] ?? catId;
              const hero = catVenues[0];
              return (
                <div
                  key={catId}
                  className="group relative overflow-hidden rounded-[20px] h-[240px] md:h-[300px]"
                >
                  {hero && (
                    <img
                      src={cl(hero.image, 800, 500)}
                      alt={`${label} category`}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.3) 55%, transparent 100%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                    <p
                      className="text-[10px] tracking-[0.16em] uppercase mb-1.5"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-gold)",
                        fontWeight: 600,
                      }}
                    >
                      {catVenues.length} venue{catVenues.length !== 1 ? "s" : ""} listed
                    </p>
                    <h3
                      className="text-[22px] md:text-[26px] tracking-tight font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {label}
                    </h3>
                    <p
                      className="text-[12px] mt-1 opacity-50 leading-relaxed"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {catVenues.map((v) => v.name).join(" / ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="mt-6 p-5 md:p-6 rounded-[16px]"
            style={{
              background: "var(--color-bg-card)",
              border: "1px dashed var(--color-border-gold)",
            }}
          >
            <div className="md:flex md:items-center md:justify-between">
              <div>
                <p
                  className="text-[14px] font-bold mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                  }}
                >
                  Your category not listed?
                </p>
                <p
                  className="text-[13px]"
                  style={{
                    fontWeight: 300,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Wellness, sports, tours, cultural experiences — we&apos;re expanding.
                </p>
              </div>
              <a
                href={PARTNER_WA}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 md:mt-0 px-5 py-2.5 rounded-full text-[13px] font-semibold"
                style={{
                  fontFamily: "var(--font-display)",
                  border: "1px solid var(--color-border-gold)",
                  color: "var(--color-gold)",
                }}
              >
                Tell us what you offer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Getting started: editorial 3-step ── */}
      <section
        className="py-14 md:py-20"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(201,169,110,0.03) 50%, transparent 100%)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Getting Started
          </p>
          <h2
            className="text-[26px] md:text-[36px] leading-[1.1] tracking-[-0.02em] mb-10 md:mb-14"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
            }}
          >
            Three steps to new customers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {[
              {
                step: "01",
                title: "Connect",
                desc: "Send us a WhatsApp message. We discuss your venue, your audience and what makes you unique.",
              },
              {
                step: "02",
                title: "Curate",
                desc: "We photograph your space, write your listing in seven languages and position you in the discovery experience.",
              },
              {
                step: "03",
                title: "Convert",
                desc: "Visitors find you through our curated platform and book directly via WhatsApp concierge.",
              },
            ].map((s) => (
              <div key={s.step}>
                <p
                  className="text-[42px] md:text-[52px] font-bold tracking-tight leading-none mb-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    WebkitTextStroke: "1px var(--color-gold)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {s.step}
                </p>
                <h3
                  className="text-[18px] font-bold mb-2 tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-[13px] leading-relaxed"
                  style={{
                    fontWeight: 300,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <p
            className="mt-10 text-[12px]"
            style={{
              color: "var(--color-text-muted)",
              fontStyle: "italic",
            }}
          >
            No listing fees, no monthly subscriptions. Performance-based partnership.
          </p>
        </div>
      </section>

      {/* ── Current portfolio — editorial grid ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Current Portfolio
          </p>
          <h2
            className="text-[26px] md:text-[36px] leading-[1.1] tracking-[-0.02em] mb-3"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
            }}
          >
            Venues already on the platform
          </h2>
          <p
            className="text-[14px] mb-10 md:mb-14 max-w-[460px]"
            style={{
              fontWeight: 300,
              color: "var(--color-text-secondary)",
            }}
          >
            A curated selection of Magaluf&apos;s best — growing every week.
          </p>

          {/* Editorial: 3-col desktop, 2-col mobile, balanced */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {VENUES.map((venue, i) => {
              const isLastOrphan = VENUES.length % 3 === 1 && i === VENUES.length - 1;
              const isLastPairStart = VENUES.length % 3 === 2 && i === VENUES.length - 2;
              return (
              <div
                key={venue.slug}
                className={`group relative overflow-hidden rounded-[16px] ${
                  isLastOrphan ? "md:col-span-3 aspect-[21/9]" :
                  isLastPairStart ? "aspect-[4/5]" : "aspect-[4/5]"
                }`}
              >
                <img
                  src={cl(venue.image, 500, 625)}
                  alt={venue.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,10,10,0.88) 0%, rgba(10,10,10,0.15) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-3.5 md:p-4">
                  <p
                    className="text-[9px] md:text-[10px] tracking-[0.14em] uppercase mb-0.5"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-gold)",
                      fontWeight: 500,
                    }}
                  >
                    {CATEGORY_LABELS[venue.category] ?? venue.category}
                  </p>
                  <h3
                    className="text-[13px] md:text-[15px] tracking-tight leading-snug font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {venue.name}
                  </h3>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <div className="max-w-[600px] mx-auto text-center">
            <p
              className="text-[10px] md:text-xs tracking-[0.2em] uppercase mb-5"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-gold)",
                fontWeight: 600,
              }}
            >
              Ready to grow?
            </p>
            <h2
              className="text-[28px] md:text-[40px] leading-[1.08] tracking-[-0.02em] mb-5"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
              }}
            >
              Let&apos;s talk about your venue
            </h2>
            <p
              className="text-[14px] md:text-[16px] mb-8 leading-relaxed"
              style={{
                fontWeight: 300,
                color: "var(--color-text-secondary)",
              }}
            >
              Send us a WhatsApp message and we&apos;ll arrange a visit. No
              commitments, no fees — just a conversation.
            </p>
            <a
              href={PARTNER_WA}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full text-[15px] font-semibold transition-all duration-300 hover:scale-[1.02]"
              style={{
                fontFamily: "var(--font-display)",
                background: "var(--color-gold)",
                color: "var(--color-bg)",
              }}
            >
              {WA_SVG}
              Send a WhatsApp Message
            </a>
            <p
              className="mt-6 text-[12px]"
              style={{
                color: "var(--color-text-muted)",
                fontWeight: 300,
              }}
            >
              Or see how visitors experience the platform:{" "}
              <a
                href={`/${lang}/preview`}
                className="underline underline-offset-2 transition-colors"
                style={{ color: "var(--color-gold)" }}
              >
                View customer demo
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t py-7"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16 text-center">
          <p
            className="text-[11px]"
            style={{
              color: "var(--color-text-muted)",
              fontWeight: 300,
            }}
          >
            Mallorca as Local — Connecting premium Mediterranean venues with
            international visitors.
          </p>
        </div>
      </footer>
    </div>
  );
}
