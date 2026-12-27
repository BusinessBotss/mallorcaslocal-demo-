import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <article>
      <div className="mb-8 p-4 rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5">
        <p className="text-[var(--text-sm)] text-[var(--color-warning)]">
          This document is pending professional legal review and may be updated before public launch.
        </p>
      </div>

      <h1 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-2">
        Terms &amp; Conditions
      </h1>
      <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mb-10">
        Last updated: December 2026
      </p>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          1. Service Description
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-4">
          Mallorca as Local is a tourism discovery and recommendation platform. We curate local experiences,
          venues, and activities in Mallorca and present them for informational purposes. Our platform helps
          visitors discover what the island has to offer through the eyes of people who live here.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          2. Nature of the Service
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-4">
          Mallorca as Local is not a booking platform, travel agency, or payment processor. We facilitate
          communication between visitors and local experiences through WhatsApp.
        </p>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-4 font-medium">
          A request sent via WhatsApp does not constitute a confirmed booking. Our team will respond with
          availability, details, and any applicable conditions. Arrangements are confirmed only after
          explicit confirmation from our team.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          3. User Responsibilities
        </h2>
        <div className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed space-y-3">
          <p>By using this platform, you agree to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide accurate information when making requests.</li>
            <li>Use the platform for lawful purposes only.</li>
            <li>Not attempt to disrupt or misuse the service.</li>
            <li>Respect any terms communicated by individual venues or experience providers.</li>
          </ul>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          4. Intellectual Property
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          All content on this platform, including text, images, design, and branding, is the property of
          Mallorca as Local or its licensors. You may not reproduce, distribute, or create derivative
          works without prior written consent.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          5. Limitation of Liability
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          Mallorca as Local provides recommendations in good faith. We are not responsible for the
          quality, availability, pricing, or safety of third-party venues and experiences. Any arrangements
          made through our platform are between you and the experience provider. We do not guarantee
          availability or specific outcomes.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          6. Modifications
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          We reserve the right to modify these terms at any time. Changes will be reflected on this page
          with an updated revision date. Continued use of the platform after changes constitutes acceptance
          of the revised terms.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          7. Contact
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          For questions about these terms, contact us via WhatsApp at +34 644 075 065.
        </p>
      </section>

      <div className="mt-12 p-4 rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5">
        <p className="text-[var(--text-sm)] text-[var(--color-warning)]">
          This document is pending professional legal review and may be updated before public launch.
        </p>
      </div>
    </article>
  );
}
