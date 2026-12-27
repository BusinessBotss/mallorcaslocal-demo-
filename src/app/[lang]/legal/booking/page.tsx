import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Conditions",
};

export default function BookingPage() {
  return (
    <article>
      <div className="mb-8 p-4 rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5">
        <p className="text-[var(--text-sm)] text-[var(--color-warning)]">
          This document is pending professional legal review and may be updated before public launch.
        </p>
      </div>

      <h1 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-2">
        Booking Conditions
      </h1>
      <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mb-10">
        Last updated: December 2026
      </p>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          1. Communication Channel
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          Mallorca as Local uses WhatsApp as the primary communication channel for experience requests
          and inquiries. WhatsApp is used as a messaging tool, not as a booking or payment system.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          2. Requests Are Not Bookings
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed font-medium">
          A request sent via WhatsApp does not constitute a confirmed booking. Sending a request
          does not guarantee availability, pricing, or any specific arrangement. Our team will
          review your request and respond with the relevant details.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          3. Confirmation Process
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          An arrangement is considered confirmed only after explicit written confirmation from
          our team via WhatsApp, including all agreed details such as date, time, number of
          participants, and any applicable conditions.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          4. Availability
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          All experiences, venues, and activities listed on the platform are subject to
          availability. Listing an experience does not guarantee that it is currently available
          or will be available on your requested dates.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          5. Cancellations and Changes
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          Cancellations and changes to confirmed arrangements are handled on a case-by-case basis.
          Please contact us via WhatsApp as soon as possible if you need to modify or cancel a
          confirmed arrangement. Specific cancellation policies may apply depending on the
          experience provider.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          6. Pricing
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          All experiences on this platform are listed as &ldquo;On Request.&rdquo; Pricing details,
          when applicable, will be communicated directly by our team during the arrangement
          process. We do not display public pricing on the platform.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          7. Contact
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          For all booking-related inquiries, contact us via WhatsApp at +34 644 075 065.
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
