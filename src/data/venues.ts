import type { Venue, CategoryInfo } from "@/types";

export const HERO_IMAGE_ID = "v1774300396/28_dwfybr.png";
export const CLOUDINARY_BASE = "https://res.cloudinary.com/dxhef6dju/image/upload";

export const categories: CategoryInfo[] = [
  {
    key: "food-drinks",
    icon: "🍽",
    label: {
      en: "Food & Drinks",
      es: "Gastronomía",
      de: "Essen & Trinken",
      ar: "مأكولات ومشروبات"
    },
    description: {
      en: "From traditional tapas to hidden local gems",
      es: "Desde tapas tradicionales hasta joyas locales ocultas",
      de: "Von traditionellen Tapas bis zu versteckten lokalen Juwelen",
      ar: "من التاباس التقليدية إلى الجواهر المحلية المخفية"
    }
  },
  {
    key: "beach-clubs",
    icon: "🏖",
    label: {
      en: "Beach Clubs",
      es: "Beach Clubs",
      de: "Beach Clubs",
      ar: "نوادي الشاطئ"
    },
    description: {
      en: "The best spots to enjoy sun, sea, and cocktails",
      es: "Los mejores lugares para disfrutar del sol, mar y cócteles",
      de: "Die besten Spots für Sonne, Meer und Cocktails",
      ar: "أفضل الأماكن للاستمتاع بالشمس والبحر والكوكتيلات"
    }
  },
  {
    key: "nightlife",
    icon: "🌙",
    label: {
      en: "Nightlife",
      es: "Vida Nocturna",
      de: "Nachtleben",
      ar: "الحياة الليلية"
    },
    description: {
      en: "Where the night comes alive in Mallorca",
      es: "Donde la noche cobra vida en Mallorca",
      de: "Wo die Nacht in Mallorca zum Leben erwacht",
      ar: "حيث تنبض الليلة بالحياة في مايوركا"
    }
  },
  {
    key: "experiences",
    icon: "⚡",
    label: {
      en: "Experiences",
      es: "Experiencias",
      de: "Erlebnisse",
      ar: "تجارب"
    },
    description: {
      en: "Unique activities and adventures on the island",
      es: "Actividades y aventuras únicas en la isla",
      de: "Einzigartige Aktivitäten und Abenteuer auf der Insel",
      ar: "أنشطة ومغامرات فريدة في الجزيرة"
    }
  },
  {
    key: "explore",
    icon: "🗺",
    label: {
      en: "Explore Mallorca",
      es: "Explorar Mallorca",
      de: "Mallorca Entdecken",
      ar: "استكشف مايوركا"
    },
    description: {
      en: "Hidden beaches, mountain trails, and secret spots",
      es: "Playas escondidas, senderos de montaña y rincones secretos",
      de: "Versteckte Strände, Bergpfade und Geheimtipps",
      ar: "شواطئ مخفية ومسارات جبلية وأماكن سرية"
    }
  },
  {
    key: "events",
    icon: "📅",
    label: {
      en: "Events",
      es: "Eventos",
      de: "Events",
      ar: "فعاليات"
    },
    description: {
      en: "What's happening this week and beyond",
      es: "Qué pasa esta semana y más allá",
      de: "Was diese Woche und darüber hinaus passiert",
      ar: "ما يحدث هذا الأسبوع وما بعده"
    }
  },
];

export const venues: Venue[] = [
  {
    slug: "jet-ski-tour",
    category: "experiences",
    name: "Jet Ski Tour",
    tagline: {
      en: "Ride the Mediterranean waves",
      es: "Surca las olas del Mediterráneo",
      de: "Reite auf den Wellen des Mittelmeers",
      ar: "امتطِ أمواج البحر المتوسط"
    },
    description: {
      en: "Experience the thrill of jet skiing along Mallorca's stunning coastline. Multiple routes available from beginner-friendly to advanced adventures.",
      es: "Vive la emoción del jet ski a lo largo de la impresionante costa de Mallorca. Múltiples rutas disponibles desde principiantes hasta aventuras avanzadas.",
      de: "Erleben Sie den Nervenkitzel des Jet-Ski-Fahrens entlang Mallorcas atemberaubender Küste.",
      ar: "استمتع بإثارة ركوب الجت سكي على طول ساحل مايوركا المذهل."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774107976/5_d0638s.png",
    tags: ["water-sports", "adventure", "outdoor"],
    featured: true
  },
  {
    slug: "boat-rental",
    category: "experiences",
    name: "Boat Rental",
    tagline: {
      en: "Your own private boat adventure",
      es: "Tu propia aventura en barco privado",
      de: "Dein eigenes privates Bootabenteuer",
      ar: "مغامرتك الخاصة بالقارب"
    },
    description: {
      en: "Rent a boat and explore Mallorca's hidden coves, crystal-clear waters, and dramatic coastline at your own pace.",
      es: "Alquila un barco y explora las calas escondidas de Mallorca, aguas cristalinas y costa dramática a tu ritmo.",
      de: "Mieten Sie ein Boot und erkunden Sie Mallorcas versteckte Buchten und kristallklares Wasser.",
      ar: "استأجر قاربًا واستكشف خلجان مايوركا المخفية بالوتيرة التي تناسبك."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774300395/8_gf0yft.png",
    tags: ["water-sports", "rental", "outdoor"],
    featured: true
  },
  {
    slug: "barbuda-beach",
    category: "beach-clubs",
    name: "Barbuda Beach",
    tagline: {
      en: "Mediterranean beachfront dining & vibes",
      es: "Gastronomía y ambiente frente al mar",
      de: "Mediterranes Strandrestaurant & Vibes",
      ar: "مطعم شاطئي متوسطي وأجواء رائعة"
    },
    description: {
      en: "A stunning beachfront venue offering Mediterranean cuisine with panoramic sea views. Perfect for sunset cocktails and long lunches.",
      es: "Un impresionante local frente al mar con cocina mediterránea y vistas panorámicas.",
      de: "Ein atemberaubendes Strandlokal mit mediterraner Küche und Panorama-Meerblick.",
      ar: "مكان شاطئي مذهل يقدم المأكولات المتوسطية مع إطلالات بانورامية على البحر."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774302220/Screenshot_2026-03-23_at_22.43.25_i6psxa.png",
    tags: ["beachfront", "dining", "cocktails"],
    featured: true
  },
  {
    slug: "beach-club-folies",
    category: "beach-clubs",
    name: "Beach Club Folies",
    tagline: {
      en: "Premium beach club experience",
      es: "Experiencia premium de beach club",
      de: "Premium Beach Club Erlebnis",
      ar: "تجربة نادي شاطئي فاخرة"
    },
    description: {
      en: "An exclusive beach club offering premium service, curated music, and an unbeatable beachfront atmosphere.",
      es: "Un beach club exclusivo con servicio premium, música curada y ambiente inigualable frente al mar.",
      de: "Ein exklusiver Beach Club mit Premium-Service und unschlagbarer Strandatmosphäre.",
      ar: "نادي شاطئي حصري يقدم خدمة متميزة وأجواء شاطئية لا تُضاهى."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774300401/15_rvbkq8.png",
    tags: ["premium", "music", "cocktails"]
  },
  {
    slug: "bcm-nightlife",
    category: "nightlife",
    name: "BCM Nightlife",
    tagline: {
      en: "Mallorca's legendary mega-club",
      es: "El mega-club legendario de Mallorca",
      de: "Mallorcas legendärer Mega-Club",
      ar: "النادي الأسطوري الضخم في مايوركا"
    },
    description: {
      en: "One of Europe's largest nightclubs, BCM has been the heart of Magaluf nightlife for decades with world-class DJs and unforgettable nights.",
      es: "Uno de los clubes más grandes de Europa, BCM ha sido el corazón de la vida nocturna de Magaluf durante décadas.",
      de: "Einer der größten Nachtclubs Europas — BCM ist seit Jahrzehnten das Herz des Nachtlebens von Magaluf.",
      ar: "أحد أكبر النوادي الليلية في أوروبا، كان BCM قلب الحياة الليلية في ماغالوف لعقود."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774302375/Screenshot_2026-03-23_at_22.45.56_bhplz9.png",
    tags: ["club", "dj", "nightlife"],
    featured: true
  },
  {
    slug: "social-club",
    category: "nightlife",
    name: "Social Club",
    tagline: {
      en: "Where locals meet and the night begins",
      es: "Donde los locales se encuentran y la noche comienza",
      de: "Wo Einheimische sich treffen und die Nacht beginnt",
      ar: "حيث يلتقي السكان المحليون وتبدأ الليلة"
    },
    description: {
      en: "A vibrant social hub with great cocktails, live events, and a welcoming atmosphere that brings people together.",
      es: "Un centro social vibrante con cócteles excelentes, eventos en vivo y un ambiente acogedor.",
      de: "Ein lebhafter sozialer Treffpunkt mit tollen Cocktails und einladender Atmosphäre.",
      ar: "مركز اجتماعي نابض بالحياة بكوكتيلات رائعة وأجواء ترحيبية."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774107977/4_ykfzz0.png",
    tags: ["bar", "social", "cocktails"]
  },
  {
    slug: "panama-jack",
    category: "food-drinks",
    name: "Panama Jack",
    tagline: {
      en: "Tropical flavors in a relaxed setting",
      es: "Sabores tropicales en un ambiente relajado",
      de: "Tropische Aromen in entspannter Atmosphäre",
      ar: "نكهات استوائية في أجواء مريحة"
    },
    description: {
      en: "A laid-back venue serving tropical-inspired cuisine and creative cocktails in a warm, inviting atmosphere.",
      es: "Un local relajado que sirve cocina de inspiración tropical y cócteles creativos.",
      de: "Ein entspanntes Lokal mit tropisch inspirierter Küche und kreativen Cocktails.",
      ar: "مكان مريح يقدم مأكولات استوائية وكوكتيلات إبداعية."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774372179/1-scaled.jpg_ag1v3h.webp",
    tags: ["restaurant", "cocktails", "casual"]
  },
  {
    slug: "red-lion",
    category: "food-drinks",
    name: "Red Lion",
    tagline: {
      en: "Classic pub atmosphere with a Mallorca twist",
      es: "Atmósfera clásica de pub con un toque mallorquín",
      de: "Klassische Pub-Atmosphäre mit Mallorca-Touch",
      ar: "أجواء حانة كلاسيكية بلمسة مايوركية"
    },
    description: {
      en: "A well-loved local meeting point combining classic pub comfort with live sports and great food.",
      es: "Un querido punto de encuentro local que combina la comodidad de un pub clásico con deportes en vivo y buena comida.",
      de: "Ein beliebter lokaler Treffpunkt mit Pub-Komfort, Live-Sport und gutem Essen.",
      ar: "نقطة لقاء محلية محبوبة تجمع بين راحة الحانة الكلاسيكية والرياضة الحية والطعام الجيد."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774372174/IMG_5686_i8hxqh.jpg",
    tags: ["pub", "sports", "food"]
  },
  {
    slug: "gringos-bingos",
    category: "nightlife",
    name: "Gringos Bingos",
    tagline: {
      en: "The wildest night out in Magaluf",
      es: "La noche más salvaje de Magaluf",
      de: "Die wildeste Nacht in Magaluf",
      ar: "أكثر الليالي جنونًا في ماغالوف"
    },
    description: {
      en: "An iconic Magaluf entertainment experience with live shows, games, and an electric party atmosphere.",
      es: "Una experiencia de entretenimiento icónica de Magaluf con shows en vivo, juegos y ambiente eléctrico.",
      de: "Ein ikonisches Magaluf-Unterhaltungserlebnis mit Live-Shows und elektrisierender Party-Atmosphäre.",
      ar: "تجربة ترفيهية أيقونية في ماغالوف مع عروض حية وأجواء حفلة كهربائية."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774372793/e1_wytmwc.webp",
    tags: ["entertainment", "shows", "nightlife"]
  },
  {
    slug: "massimo-pizza",
    category: "food-drinks",
    name: "Massimo Pizza",
    tagline: {
      en: "Authentic Italian pizza in Mallorca",
      es: "Pizza italiana auténtica en Mallorca",
      de: "Authentische italienische Pizza auf Mallorca",
      ar: "بيتزا إيطالية أصيلة في مايوركا"
    },
    description: {
      en: "Hand-crafted Italian pizza made with traditional recipes and the freshest ingredients. A local favorite.",
      es: "Pizza italiana artesanal hecha con recetas tradicionales y los ingredientes más frescos.",
      de: "Handgemachte italienische Pizza nach traditionellen Rezepten mit frischesten Zutaten.",
      ar: "بيتزا إيطالية يدوية الصنع بوصفات تقليدية ومكونات طازجة."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774107978/9_l7ileb.png",
    tags: ["restaurant", "pizza", "italian"]
  },
  {
    slug: "sunsets-heatwave-boat",
    category: "experiences",
    name: "Sunsets Heatwave Boat",
    tagline: {
      en: "Sunset boat parties on the Mediterranean",
      es: "Fiestas en barco al atardecer en el Mediterráneo",
      de: "Sonnenuntergangs-Bootspartys auf dem Mittelmeer",
      ar: "حفلات القوارب عند غروب الشمس في البحر المتوسط"
    },
    description: {
      en: "The ultimate sunset experience — cruise along Mallorca's coastline with music, drinks, and unforgettable views.",
      es: "La experiencia definitiva al atardecer — navega por la costa de Mallorca con música, bebidas y vistas inolvidables.",
      de: "Das ultimative Sonnenuntergangserlebnis — Kreuzfahrt entlang Mallorcas Küste mit Musik und Drinks.",
      ar: "تجربة غروب الشمس المطلقة — أبحر على طول ساحل مايوركا مع الموسيقى والمشروبات."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774107981/6_iivrjt.png",
    tags: ["boat", "sunset", "party"],
    featured: true
  },
  {
    slug: "tabana",
    category: "nightlife",
    name: "Tabana",
    tagline: {
      en: "Upscale nightlife in the heart of Magaluf",
      es: "Vida nocturna exclusiva en el corazón de Magaluf",
      de: "Gehobenes Nachtleben im Herzen von Magaluf",
      ar: "حياة ليلية راقية في قلب ماغالوف"
    },
    description: {
      en: "A premium nightlife venue offering a sophisticated atmosphere, top DJs, and an exclusive experience.",
      es: "Un local nocturno premium con atmósfera sofisticada, DJs top y una experiencia exclusiva.",
      de: "Ein Premium-Nachtlokal mit anspruchsvoller Atmosphäre und exklusivem Erlebnis.",
      ar: "مكان ليلي فاخر يقدم أجواء راقية وتجربة حصرية."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774300400/13_ztcm3p.png",
    tags: ["club", "premium", "nightlife"]
  },
  {
    slug: "shisha-lounge",
    category: "food-drinks",
    name: "Shisha Lounge",
    tagline: {
      en: "Relax with premium shisha and cocktails",
      es: "Relájate con shisha premium y cócteles",
      de: "Entspannen Sie mit Premium-Shisha und Cocktails",
      ar: "استرخِ مع الشيشة الفاخرة والكوكتيلات"
    },
    description: {
      en: "A relaxed, atmospheric lounge offering premium shisha, creative cocktails, and a chill Mediterranean vibe.",
      es: "Un lounge relajado y atmosférico con shisha premium, cócteles creativos y ambiente mediterráneo.",
      de: "Eine entspannte Lounge mit Premium-Shisha und kreativen Cocktails.",
      ar: "صالة مريحة وأجوائية تقدم الشيشة الفاخرة والكوكتيلات الإبداعية."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774107980/10_gojczo.png",
    tags: ["lounge", "shisha", "cocktails"]
  },
  {
    slug: "mcp-club-pass",
    category: "nightlife",
    name: "MCP Club Pass",
    tagline: {
      en: "Your all-access pass to Magaluf nightlife",
      es: "Tu pase de acceso total a la vida nocturna de Magaluf",
      de: "Dein All-Access-Pass für Magalufs Nachtleben",
      ar: "تصريحك الشامل للحياة الليلية في ماغالوف"
    },
    description: {
      en: "An all-inclusive nightlife pass providing access to multiple venues and exclusive deals across Magaluf's best spots.",
      es: "Un pase nocturno todo incluido con acceso a múltiples locales y ofertas exclusivas en los mejores lugares de Magaluf.",
      de: "Ein All-Inclusive Nachtleben-Pass mit Zugang zu mehreren Locations in Magaluf.",
      ar: "تصريح ليلي شامل يوفر الوصول إلى أماكن متعددة في ماغالوف."
    },
    location: "Magaluf",
    area: "Southwest Mallorca",
    image: "v1774365725/IMG_5725_hssktr.jpg",
    tags: ["pass", "nightlife", "all-access"]
  },
];

export function getVenueBySlug(slug: string): Venue | undefined {
  return venues.find((v) => v.slug === slug);
}

export function getVenuesByCategory(category: string): Venue[] {
  return venues.filter((v) => v.category === category);
}

export function getFeaturedVenues(): Venue[] {
  return venues.filter((v) => v.featured);
}
