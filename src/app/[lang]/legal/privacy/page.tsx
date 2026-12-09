import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <article>
      <div className="mb-8 p-4 rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5">
        <p className="text-[var(--text-sm)] text-[var(--color-warning)]">
          This document is pending professional legal review and may be updated before public launch.
        </p>
      </div>

      <h1 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-2">
        Privacy Policy
      </h1>
      <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mb-10">
        Last updated: December 2026
      </p>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          1. Data Controller
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          Mallorca as Local operates this website and is responsible for the processing of personal data
          as described in this policy. For inquiries, contact us via WhatsApp at +34 644 075 065.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          2. Data We Collect
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-4">
          We collect minimal personal data. This platform does not require account creation
          or login. The data we may process includes:
        </p>
        <ul className="list-disc pl-6 text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed space-y-2">
          <li>Information you voluntarily share when contacting us via WhatsApp (name, phone number, message content).</li>
          <li>Basic analytics data (page views, anonymized usage patterns) if analytics are enabled with your consent.</li>
          <li>Language preference stored locally in your browser.</li>
        </ul>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mt-4">
          Your &ldquo;My Plan&rdquo; selections are stored exclusively in your browser&rsquo;s local storage
          and are never transmitted to our servers.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          3. Purpose of Data Processing
        </h2>
        <ul className="list-disc pl-6 text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed space-y-2">
          <li>To respond to your inquiries and requests sent via WhatsApp.</li>
          <li>To improve the quality and relevance of our recommendations.</li>
          <li>To analyze anonymized usage patterns and improve the platform.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          4. Third-Party Services
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-3">
          This platform uses the following third-party services:
        </p>
        <ul className="list-disc pl-6 text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed space-y-2">
          <li><strong>Vercel</strong> — Website hosting and delivery.</li>
          <li><strong>Cloudinary</strong> — Image optimization and delivery.</li>
          <li><strong>WhatsApp (Meta)</strong> — Communication channel for inquiries and requests.</li>
          <li><strong>Google Fonts</strong> — Typography delivery.</li>
        </ul>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mt-3">
          Each service has its own privacy policy and data handling practices.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          5. Cookies
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          This platform uses minimal cookies. Essential cookies may be used for basic functionality.
          Analytics cookies are used only with your explicit consent. See our Cookie Policy for details.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          6. Your Rights
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-3">
          You have the right to:
        </p>
        <ul className="list-disc pl-6 text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed space-y-2">
          <li>Access the personal data we hold about you.</li>
          <li>Request correction or deletion of your data.</li>
          <li>Withdraw consent for data processing at any time.</li>
          <li>Lodge a complaint with a data protection authority.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          7. Contact
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          For privacy-related inquiries, contact us via WhatsApp at +34 644 075 065.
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
