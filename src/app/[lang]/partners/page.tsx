import { Metadata } from "next";
import { CLOUDINARY_BASE, WHATSAPP_BASE_URL, SITE_NAME } from "@/lib/constants";
import { VENUES, CATEGORIES, img } from "@/lib/preview-data";

export const metadata: Metadata = {
  title: `Partner with ${SITE_NAME} — Reach International Visitors`,
  description:
    "Join Mallorca as Local and connect your business with curated international visitors looking for authentic Mediterranean experiences.",
};

const STATS = [
  { value: "7", label: "Languages" },
  { value: "13+", label: "Curated Venues" },
  { value: "5", label: "Group Types" },
  { value: "24/7", label: "WhatsApp Concierge" },
];

const BENEFITS = [
  {
    title: "Curated Visibility",
    description:
      "Your venue featured alongside hand-selected Mediterranean experiences, not lost in a sea of generic listings.",
  },
  {
    title: "International Reach",
    description:
      "Our platform speaks seven languages, connecting you directly with visitors from across Europe and beyond.",
  },
  {
    title: "Group Bookings",
    description:
      "Stag parties, hen weekends, birthdays, corporate retreats — we bring qualified groups directly to your door.",
  },
  {
    title: "Zero Upfront Cost",
    description:
      "No listing fees, no monthly subscriptions. We grow together with performance-based partnerships.",
  },
  {
    title: "Quality Traffic",
    description:
      "Every inquiry comes through personal WhatsApp concierge, meaning higher intent and better conversion than open marketplaces.",
  },
  {
    title: "Brand Control",
    description:
      "You approve every photo, description, and offer. Your brand is presented exactly how you want it.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Connect",
    description:
      "Reach out via WhatsApp. We'll discuss your venue, your audience, and how we can work together.",
  },
  {
    step: "02",
    title: "Curate",
    description:
      "We photograph your space, craft your listing in seven languages, and position you within our discovery experience.",
  },
  {
    step: "03",
    title: "Convert",
    description:
      "Visitors discover your venue through our curated platform and book directly through our WhatsApp concierge.",
  },
];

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

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const categoryIds = ["beach-clubs", "food-drinks", "nightlife", "experiences"];

  return (
    <div
      className="min-h-dvh"
      style={{
        background: "var(--color-bg)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(201,169,110,0.08) 0%, transparent 50%, rgba(201,169,110,0.04) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,169,110,0.06) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16 pt-16 md:pt-24 pb-16 md:pb-20">
          <p
            className="text-xs tracking-[0.25em] uppercase mb-6"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Partnership Programme
          </p>
          <h1
            className="text-[36px] md:text-[56px] lg:text-[64px] leading-[1.05] tracking-tight mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-text-primary)",
            }}
          >
            Grow Your Business
            <br />
            <span style={{ color: "var(--color-gold)" }}>
              with Mallorca as Local
            </span>
          </h1>
          <p
            className="text-[17px] md:text-[20px] leading-relaxed max-w-[600px] mb-10"
            style={{
              fontWeight: 300,
              color: "var(--color-text-secondary)",
              letterSpacing: "-0.01em",
            }}
          >
            Join our curated platform connecting premium Mediterranean venues
            with international visitors who want authentic local experiences.
          </p>
          <a
            href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hi! I'm interested in partnering with Mallorca as Local. I'd like to learn more about listing my venue.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-[15px] font-semibold transition-all duration-300 hover:scale-[1.02]"
            style={{
              fontFamily: "var(--font-display)",
              background: "var(--color-gold)",
              color: "var(--color-bg)",
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Start a Conversation
          </a>
        </div>
      </section>

      {/* Stats bar */}
      <section
        className="border-y"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="py-8 md:py-10 text-center"
                style={{
                  borderRight:
                    i < STATS.length - 1 && (i < 1 || i === 2)
                      ? "1px solid var(--color-border)"
                      : undefined,
                  borderBottom:
                    i < 2 ? "1px solid var(--color-border)" : undefined,
                }}
              >
                <p
                  className="text-[32px] md:text-[40px] font-bold tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                  }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[13px] mt-1 tracking-wide uppercase"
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

      {/* Why Partner */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Why Partner With Us
          </p>
          <h2
            className="text-[28px] md:text-[42px] leading-tight tracking-tight mb-12 md:mb-16"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-text-primary)",
            }}
          >
            Built for quality,
            <br />
            not quantity
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="p-6 md:p-8 rounded-[20px] transition-colors duration-300"
                style={{
                  background: "var(--color-bg-card)",
                  border: "1px solid var(--color-border)",
                }}
              >
                <h3
                  className="text-[17px] mb-3 tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {benefit.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed"
                  style={{
                    fontWeight: 300,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Showcase */}
      <section
        className="py-16 md:py-24"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(201,169,110,0.03) 50%, transparent 100%)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Featured Categories
          </p>
          <h2
            className="text-[28px] md:text-[42px] leading-tight tracking-tight mb-12 md:mb-16"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-text-primary)",
            }}
          >
            Where your venue fits
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {categoryIds.map((catId) => {
              const venues = VENUES.filter((v) => v.category === catId);
              const label = CATEGORY_LABELS[catId] ?? catId;
              const heroVenue = venues[0];
              return (
                <div
                  key={catId}
                  className="group relative overflow-hidden rounded-[20px] h-[260px] md:h-[320px]"
                >
                  {heroVenue && (
                    <img
                      src={cl(heroVenue.image, 800, 500)}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.3) 60%, transparent 100%)",
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <p
                      className="text-xs tracking-[0.2em] uppercase mb-2"
                      style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-gold)",
                        fontWeight: 600,
                      }}
                    >
                      {venues.length} venue{venues.length !== 1 ? "s" : ""}{" "}
                      listed
                    </p>
                    <h3
                      className="text-[22px] md:text-[28px] tracking-tight"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 800,
                        color: "var(--color-text-primary)",
                      }}
                    >
                      {label}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="mt-10 p-6 md:p-8 rounded-[20px] text-center"
            style={{
              background: "var(--color-bg-card)",
              border: "1px dashed var(--color-border-gold)",
            }}
          >
            <p
              className="text-[15px] mb-2"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                color: "var(--color-gold)",
              }}
            >
              Your category not listed?
            </p>
            <p
              className="text-[14px]"
              style={{
                fontWeight: 300,
                color: "var(--color-text-secondary)",
              }}
            >
              We&apos;re expanding. Wellness, sports, tours, cultural
              experiences — tell us what you offer.
            </p>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            How It Works
          </p>
          <h2
            className="text-[28px] md:text-[42px] leading-tight tracking-tight mb-12 md:mb-16"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-text-primary)",
            }}
          >
            Three steps to
            <br />
            new customers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {STEPS.map((step) => (
              <div key={step.step} className="relative">
                <p
                  className="text-[48px] md:text-[56px] font-bold tracking-tight leading-none mb-4"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold-muted)",
                    WebkitTextStroke: "1px var(--color-gold)",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {step.step}
                </p>
                <h3
                  className="text-[20px] mb-3 tracking-tight"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "var(--color-text-primary)",
                  }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-[14px] leading-relaxed"
                  style={{
                    fontWeight: 300,
                    color: "var(--color-text-secondary)",
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section
        className="py-16 md:py-24"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(201,169,110,0.03) 50%, transparent 100%)",
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16">
          <p
            className="text-xs tracking-[0.25em] uppercase mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-gold)",
              fontWeight: 600,
            }}
          >
            Current Portfolio
          </p>
          <h2
            className="text-[28px] md:text-[42px] leading-tight tracking-tight mb-4"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              color: "var(--color-text-primary)",
            }}
          >
            Venues already on the platform
          </h2>
          <p
            className="text-[15px] mb-12 md:mb-16 max-w-[500px]"
            style={{
              fontWeight: 300,
              color: "var(--color-text-secondary)",
            }}
          >
            A curated selection of Magaluf&apos;s best — growing every week.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {VENUES.map((venue) => (
              <div
                key={venue.slug}
                className="group relative overflow-hidden rounded-[16px] aspect-[4/5]"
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
                      "linear-gradient(to top, rgba(10,10,10,0.85) 0%, rgba(10,10,10,0.2) 50%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p
                    className="text-[10px] tracking-[0.15em] uppercase mb-1"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-gold)",
                      fontWeight: 500,
                    }}
                  >
                    {CATEGORY_LABELS[venue.category] ?? venue.category}
                  </p>
                  <h3
                    className="text-[14px] md:text-[15px] tracking-tight leading-snug"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      color: "var(--color-text-primary)",
                    }}
                  >
                    {venue.name}
                  </h3>
                </div>
              </div>
            ))}

            {/* Placeholder slots for future partners */}
            {[1, 2, 3].map((i) => (
              <div
                key={`placeholder-${i}`}
                className="relative overflow-hidden rounded-[16px] aspect-[4/5] flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-bg-card) 0%, rgba(201,169,110,0.04) 100%)",
                  border: "1px dashed var(--color-border-gold)",
                }}
              >
                <div className="text-center px-4">
                  <div
                    className="w-10 h-10 mx-auto mb-3 rounded-full flex items-center justify-center"
                    style={{ background: "var(--color-gold-muted)" }}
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
                      style={{ color: "var(--color-gold)" }}
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                  <p
                    className="text-[12px]"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 500,
                      color: "var(--color-text-muted)",
                    }}
                  >
                    Your venue here
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16 text-center">
          <div className="max-w-[640px] mx-auto">
            <p
              className="text-xs tracking-[0.25em] uppercase mb-6"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-gold)",
                fontWeight: 600,
              }}
            >
              Ready to grow?
            </p>
            <h2
              className="text-[28px] md:text-[42px] leading-tight tracking-tight mb-6"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                color: "var(--color-text-primary)",
              }}
            >
              Let&apos;s talk about
              <br />
              your venue
            </h2>
            <p
              className="text-[15px] md:text-[17px] mb-10 leading-relaxed"
              style={{
                fontWeight: 300,
                color: "var(--color-text-secondary)",
              }}
            >
              Send us a WhatsApp message and we&apos;ll arrange a visit to your
              venue. No commitments, no fees — just a conversation about how we
              can work together.
            </p>
            <a
              href={`${WHATSAPP_BASE_URL}?text=${encodeURIComponent("Hi! I'm interested in partnering with Mallorca as Local. I'd like to learn more about listing my venue.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-[16px] font-semibold transition-all duration-300 hover:scale-[1.02]"
              style={{
                fontFamily: "var(--font-display)",
                background: "var(--color-gold)",
                color: "var(--color-bg)",
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Send a WhatsApp Message
            </a>
            <p
              className="mt-6 text-[13px]"
              style={{
                color: "var(--color-text-muted)",
                fontWeight: 300,
              }}
            >
              Or see how visitors experience the platform:{" "}
              <a
                href={`/${lang}/preview`}
                className="underline underline-offset-2 transition-colors duration-200"
                style={{ color: "var(--color-gold)" }}
              >
                View customer demo
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Footer note */}
      <footer
        className="border-t py-8"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-12 lg:px-16 text-center">
          <p
            className="text-[12px]"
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
