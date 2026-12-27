import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
};

export default function CookiesPage() {
  return (
    <article>
      <div className="mb-8 p-4 rounded-[var(--radius-lg)] border border-[var(--color-warning)]/30 bg-[var(--color-warning)]/5">
        <p className="text-[var(--text-sm)] text-[var(--color-warning)]">
          This document is pending professional legal review and may be updated before public launch.
        </p>
      </div>

      <h1 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-2">
        Cookie Policy
      </h1>
      <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mb-10">
        Last updated: December 2026
      </p>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          What Are Cookies?
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          Cookies are small text files stored on your device by your web browser. They are used to
          remember preferences and improve your experience.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          How We Use Cookies
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed mb-4">
          Mallorca as Local uses minimal cookies:
        </p>
        <ul className="list-disc pl-6 text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed space-y-2">
          <li><strong>Essential cookies</strong> — Required for basic platform functionality.</li>
          <li><strong>Preference cookies</strong> — Store your language selection across visits.</li>
          <li><strong>Analytics cookies</strong> — Used only with your explicit consent to understand usage patterns.</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          Local Storage
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          Your &ldquo;My Plan&rdquo; selections are stored using your browser&rsquo;s local storage, which is
          not a cookie. This data stays entirely on your device, is never transmitted to our servers,
          and can be cleared at any time through your browser settings or by using the &ldquo;Clear Plan&rdquo;
          feature within the application.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-gold)] mb-3 font-[var(--font-display)]">
          Managing Cookies
        </h2>
        <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-relaxed">
          You can control and delete cookies through your browser settings. Disabling essential cookies
          may affect the functionality of the platform.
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
