import { notFound } from "next/navigation";
import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getVenueBySlug, getVenuesByCategory, venues, CLOUDINARY_BASE } from "@/data/venues";
import { VenueImage } from "@/components/ui/VenueImage";
import { AddToPlanButton } from "@/components/ui/AddToPlanButton";
import { VenueInquiry } from "@/components/ui/VenueInquiry";
import { FooterSection } from "@/components/sections/FooterSection";

const tagLabels: Record<string, Record<Locale, string>> = {
  "water-sports": { en: "Water sports", es: "Deportes acuáticos", de: "Wassersport", fr: "Sports nautiques", it: "Sport acquatici", ar: "رياضات مائية", ru: "Водный спорт" },
  adventure: { en: "Adventure", es: "Aventura", de: "Abenteuer", fr: "Aventure", it: "Avventura", ar: "مغامرة", ru: "Приключение" },
  outdoor: { en: "Outdoor", es: "Al aire libre", de: "Outdoor", fr: "Plein air", it: "All'aperto", ar: "في الهواء الطلق", ru: "На открытом воздухе" },
  rental: { en: "Rental", es: "Alquiler", de: "Miete", fr: "Location", it: "Noleggio", ar: "تأجير", ru: "Аренда" },
  beachfront: { en: "Beachfront", es: "Frente al mar", de: "Am Strand", fr: "Bord de mer", it: "Fronte mare", ar: "على الشاطئ", ru: "На берегу" },
  dining: { en: "Dining", es: "Gastronomía", de: "Gastronomie", fr: "Restauration", it: "Ristorazione", ar: "مطاعم", ru: "Рестораны" },
  cocktails: { en: "Cocktails", es: "Cócteles", de: "Cocktails", fr: "Cocktails", it: "Cocktail", ar: "كوكتيلات", ru: "Коктейли" },
  premium: { en: "Premium", es: "Premium", de: "Premium", fr: "Premium", it: "Premium", ar: "فاخر", ru: "Премиум" },
  music: { en: "Live music", es: "Música en vivo", de: "Live-Musik", fr: "Musique live", it: "Musica dal vivo", ar: "موسيقى حية", ru: "Живая музыка" },
  club: { en: "Club", es: "Club", de: "Club", fr: "Club", it: "Club", ar: "نادي", ru: "Клуб" },
  dj: { en: "DJ sets", es: "Sesiones DJ", de: "DJ-Sets", fr: "Sets DJ", it: "DJ set", ar: "دي جي", ru: "DJ-сеты" },
  nightlife: { en: "Nightlife", es: "Vida nocturna", de: "Nachtleben", fr: "Vie nocturne", it: "Vita notturna", ar: "حياة ليلية", ru: "Ночная жизнь" },
  bar: { en: "Bar", es: "Bar", de: "Bar", fr: "Bar", it: "Bar", ar: "بار", ru: "Бар" },
  social: { en: "Social", es: "Social", de: "Gesellig", fr: "Social", it: "Sociale", ar: "اجتماعي", ru: "Общение" },
  restaurant: { en: "Restaurant", es: "Restaurante", de: "Restaurant", fr: "Restaurant", it: "Ristorante", ar: "مطعم", ru: "Ресторан" },
  casual: { en: "Casual", es: "Informal", de: "Leger", fr: "Décontracté", it: "Informale", ar: "غير رسمي", ru: "Неформальный" },
  pub: { en: "Pub", es: "Pub", de: "Pub", fr: "Pub", it: "Pub", ar: "حانة", ru: "Паб" },
  sports: { en: "Sports", es: "Deportes", de: "Sport", fr: "Sports", it: "Sport", ar: "رياضة", ru: "Спорт" },
  food: { en: "Food", es: "Comida", de: "Essen", fr: "Cuisine", it: "Cibo", ar: "طعام", ru: "Еда" },
  entertainment: { en: "Entertainment", es: "Entretenimiento", de: "Unterhaltung", fr: "Divertissement", it: "Intrattenimento", ar: "ترفيه", ru: "Развлечения" },
  shows: { en: "Live shows", es: "Shows en vivo", de: "Live-Shows", fr: "Spectacles", it: "Spettacoli", ar: "عروض حية", ru: "Шоу" },
  pizza: { en: "Pizza", es: "Pizza", de: "Pizza", fr: "Pizza", it: "Pizza", ar: "بيتزا", ru: "Пицца" },
  italian: { en: "Italian", es: "Italiano", de: "Italienisch", fr: "Italien", it: "Italiano", ar: "إيطالي", ru: "Итальянский" },
  boat: { en: "Boat", es: "Barco", de: "Boot", fr: "Bateau", it: "Barca", ar: "قارب", ru: "Лодка" },
  sunset: { en: "Sunset", es: "Atardecer", de: "Sonnenuntergang", fr: "Coucher de soleil", it: "Tramonto", ar: "غروب", ru: "Закат" },
  party: { en: "Party", es: "Fiesta", de: "Party", fr: "Fête", it: "Festa", ar: "حفلة", ru: "Вечеринка" },
  lounge: { en: "Lounge", es: "Lounge", de: "Lounge", fr: "Lounge", it: "Lounge", ar: "صالة", ru: "Лаунж" },
  shisha: { en: "Shisha", es: "Shisha", de: "Shisha", fr: "Chicha", it: "Narghilè", ar: "شيشة", ru: "Кальян" },
  pass: { en: "Multi-venue pass", es: "Pase multisitio", de: "Multi-Venue-Pass", fr: "Pass multi-lieux", it: "Pass multi-venue", ar: "تصريح متعدد", ru: "Мульти-пропуск" },
  "all-access": { en: "All-access", es: "Acceso total", de: "All-Access", fr: "Accès total", it: "All-access", ar: "دخول شامل", ru: "Полный доступ" },
};

const processLabels: Record<Locale, { title: string; steps: [string, string][]; note: string }> = {
  en: { title: "How it works", steps: [["Send an inquiry", "Tell us what you're interested in via WhatsApp"], ["We check availability", "Our team confirms details directly with the venue"], ["You decide", "No obligation — book only if it works for you"]], note: "Inquiries are free. No booking is confirmed until you agree." },
  es: { title: "Cómo funciona", steps: [["Envía una consulta", "Cuéntanos qué te interesa por WhatsApp"], ["Verificamos disponibilidad", "Nuestro equipo confirma los detalles con el local"], ["Tú decides", "Sin compromiso — reserva solo si te conviene"]], note: "Las consultas son gratuitas. Ninguna reserva se confirma hasta tu aceptación." },
  de: { title: "So funktioniert es", steps: [["Anfrage senden", "Teilen Sie uns Ihr Interesse per WhatsApp mit"], ["Wir prüfen die Verfügbarkeit", "Unser Team klärt die Details direkt mit dem Veranstaltungsort"], ["Sie entscheiden", "Ohne Verpflichtung — buchen Sie nur, wenn es passt"]], note: "Anfragen sind kostenlos. Keine Buchung wird ohne Ihre Zustimmung bestätigt." },
  fr: { title: "Comment ça marche", steps: [["Envoyez une demande", "Dites-nous ce qui vous intéresse via WhatsApp"], ["Nous vérifions la disponibilité", "Notre équipe confirme les détails avec l'établissement"], ["Vous décidez", "Sans engagement — réservez uniquement si cela vous convient"]], note: "Les demandes sont gratuites. Aucune réservation n'est confirmée sans votre accord." },
  it: { title: "Come funziona", steps: [["Invia una richiesta", "Dicci cosa ti interessa tramite WhatsApp"], ["Verifichiamo la disponibilità", "Il nostro team conferma i dettagli con il locale"], ["Decidi tu", "Senza impegno — prenota solo se ti va bene"]], note: "Le richieste sono gratuite. Nessuna prenotazione è confermata senza il tuo consenso." },
  ar: { title: "كيف يعمل", steps: [["أرسل استفسارًا", "أخبرنا بما يهمك عبر واتساب"], ["نتحقق من التوفر", "فريقنا يؤكد التفاصيل مباشرة مع المكان"], ["أنت تقرر", "بدون التزام — احجز فقط إذا ناسبك"]], note: "الاستفسارات مجانية. لا يتم تأكيد أي حجز دون موافقتك." },
  ru: { title: "Как это работает", steps: [["Отправьте запрос", "Расскажите нам, что вас интересует, через WhatsApp"], ["Мы проверяем наличие", "Наша команда уточняет детали напрямую с заведением"], ["Вы решаете", "Без обязательств — бронируйте, только если вам подходит"]], note: "Запросы бесплатны. Бронирование не подтверждается без вашего согласия." },
};

const sectionLabels: Record<Locale, { expect: string; location: string; also: string }> = {
  en: { expect: "What to expect", location: "Location", also: "Also worth considering" },
  es: { expect: "Qué esperar", location: "Ubicación", also: "También merece la pena" },
  de: { expect: "Was Sie erwartet", location: "Standort", also: "Ebenfalls empfehlenswert" },
  fr: { expect: "À quoi s'attendre", location: "Emplacement", also: "À considérer également" },
  it: { expect: "Cosa aspettarsi", location: "Posizione", also: "Da considerare anche" },
  ar: { expect: "ماذا تتوقع", location: "الموقع", also: "يستحق النظر أيضًا" },
  ru: { expect: "Чего ожидать", location: "Расположение", also: "Также стоит рассмотреть" },
};

export async function generateStaticParams() {
  return venues.map((v) => ({ slug: v.slug }));
}

export default async function VenuePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const dict = await getDictionary(locale);
  const venue = getVenueBySlug(slug);

  if (!venue) notFound();

  const waMessage = venue.whatsappMessage
    ? venue.whatsappMessage
    : `Hi! I'm interested in ${venue.name}. Could you give me more information?`;

  const related = getVenuesByCategory(venue.category)
    .filter((v) => v.slug !== venue.slug)
    .slice(0, 3);
  const process = processLabels[locale];
  const labels = sectionLabels[locale];

  return (
    <>
      <div className="pb-[var(--section-gap)]">
        {/* Hero image */}
        <div className="relative h-[55vh] min-h-[340px] pointer-events-none" aria-hidden="true">
          <VenueImage
            src={`${CLOUDINARY_BASE}/w_1200,h_800,c_fill,q_auto,f_auto/${venue.image}`}
            alt={venue.name}
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)]/20 via-transparent to-[var(--color-bg)]" />
        </div>

        <div className="px-[var(--gutter)] max-w-3xl mx-auto -mt-24 relative z-10">
          {/* Back link */}
          <Link
            href={`/${locale}/explore`}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--glass-bg)] backdrop-blur-xl border border-[var(--glass-border)] rounded-[var(--radius-full)] text-[var(--text-xs)] text-[var(--color-text-secondary)] no-underline transition-all duration-300 hover:bg-[var(--glass-bg-hover)] hover:border-[var(--color-border-hover)] hover:text-[var(--color-text-primary)] mb-6"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M10 12l-4-4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {dict.common.back}
          </Link>

          {/* Category pill */}
          <div className="flex items-center gap-2.5 mb-4">
            <span className="px-3 py-1 text-[var(--text-xs)] text-[var(--color-gold)] font-medium tracking-wide uppercase">
              {dict.categories[venue.category as keyof typeof dict.categories]}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-[var(--text-3xl)] md:text-[var(--text-4xl)] font-bold font-[var(--font-display)] mb-2 leading-tight">
            {venue.name}
          </h1>

          {/* Tagline */}
          <p className="text-[var(--text-lg)] text-[var(--color-gold)] mb-8 font-medium leading-relaxed">
            {venue.tagline[locale]}
          </p>

          {/* Description */}
          <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-[1.85] mb-10 max-w-2xl">
            {venue.description[locale]}
          </p>

          {/* Location */}
          <div className="border-t border-[var(--glass-border)] pt-6 mb-8">
            <h2 className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest font-medium mb-3">
              {labels.location}
            </h2>
            <div className="flex items-center gap-2 text-[var(--text-sm)] text-[var(--color-text-primary)]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[var(--color-gold)] shrink-0">
                <path d="M8 8.667a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.25" />
                <path d="M8 14.667S2.667 10.667 2.667 6.667a5.333 5.333 0 0110.666 0c0 4-5.333 8-5.333 8z" stroke="currentColor" strokeWidth="1.25" />
              </svg>
              {venue.location} &middot; {venue.area}
            </div>
          </div>

          {/* What to expect */}
          <div className="border-t border-[var(--glass-border)] pt-6 mb-8">
            <h2 className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest font-medium mb-4">
              {labels.expect}
            </h2>
            <div className="flex flex-wrap gap-2">
              {venue.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-[var(--radius-full)] bg-white/5 border border-white/10 text-[var(--text-sm)] text-[var(--color-text-secondary)]"
                >
                  {tagLabels[tag]?.[locale] ?? tag}
                </span>
              ))}
              <span className="px-3.5 py-1.5 rounded-[var(--radius-full)] bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--text-sm)] text-[var(--color-gold)]">
                {dict.venue.onRequest}
              </span>
            </div>
          </div>

          {/* CTA */}
          <div className="border-t border-[var(--glass-border)] pt-8 mb-10">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <AddToPlanButton slug={slug} dict={dict} />
              <VenueInquiry lang={locale} dict={dict} message={waMessage} />
            </div>
          </div>

          {/* How it works */}
          <div className="border-t border-[var(--glass-border)] pt-8 mb-10">
            <h2 className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest font-medium mb-6">
              {process.title}
            </h2>
            <ol className="space-y-5">
              {process.steps.map(([title, desc], i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--color-gold)]/10 text-[var(--color-gold)] text-[var(--text-xs)] font-medium flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[var(--text-sm)] text-[var(--color-text-primary)] font-medium">{title}</p>
                    <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mt-0.5">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-[var(--text-xs)] text-[var(--color-text-muted)] leading-relaxed">
              {process.note}
            </p>
          </div>

          {/* Related venues */}
          {related.length > 0 && (
            <div className="border-t border-[var(--glass-border)] pt-8">
              <h2 className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest font-medium mb-5">
                {labels.also}
              </h2>
              <div className="grid gap-4">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${locale}/venues/${r.slug}`}
                    className="flex items-center gap-4 p-3 -mx-3 rounded-lg no-underline transition-colors hover:bg-white/5"
                  >
                    <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 relative">
                      <VenueImage
                        src={`${CLOUDINARY_BASE}/w_120,h_120,c_fill,q_auto,f_auto/${r.image}`}
                        alt={r.name}
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[var(--text-sm)] text-[var(--color-text-primary)] font-medium truncate">{r.name}</p>
                      <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] truncate">{r.tagline[locale]}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <FooterSection lang={locale} dict={dict} />
    </>
  );
}
