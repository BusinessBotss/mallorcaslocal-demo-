import type { Locale } from "@/lib/i18n/config";

export interface DestinationPhoto {
  id: string;
  originalUrl: string;
  cloudName: string;
  publicId: string;
  title: string;
  alt: Record<Locale, string>;
  category: "beach" | "sunset" | "viewpoint" | "sailing" | "hidden-gem" | "nightscape";
  placement: "gallery" | "explore" | "discover";
  location?: string;
  publicationStatus: "published" | "pending-duplicate";
  duplicateOf?: string;
}

export const destinationPhotos: DestinationPhoto[] = [
  {
    id: "mal-img-001",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797749/IMG_3833_jankpx.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797749/IMG_3833_jankpx.jpg",
    title: "Son Matias Beach",
    alt: {
      en: "Son Matias Beach with turquoise waters and sandy shore",
      es: "Playa de Son Matias con aguas turquesas y arena",
      de: "Strand Son Matias mit türkisem Wasser und Sandstrand",
      ar: "شاطئ سون ماتياس بمياهه الفيروزية والرمال"
    },
    category: "beach",
    placement: "explore",
    location: "Son Matias",
    publicationStatus: "published"
  },
  {
    id: "mal-img-002",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797744/IMG_7496_cy49ql.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797744/IMG_7496_cy49ql.jpg",
    title: "Rock Arch Sunset",
    alt: {
      en: "Sunset through a natural rock arch over the Mediterranean",
      es: "Puesta de sol a través de un arco de roca natural sobre el Mediterráneo",
      de: "Sonnenuntergang durch einen natürlichen Felsbogen über dem Mittelmeer",
      ar: "غروب الشمس عبر قوس صخري طبيعي فوق البحر المتوسط"
    },
    category: "viewpoint",
    placement: "discover",
    publicationStatus: "published"
  },
  {
    id: "mal-img-003",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797727/IMG_8854_u6tpif.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797727/IMG_8854_u6tpif.jpg",
    title: "Sailing at Sunset near Malgrats",
    alt: {
      en: "Sailing boat at sunset near Malgrats islands",
      es: "Velero al atardecer cerca de las islas Malgrats",
      de: "Segelboot bei Sonnenuntergang nahe der Malgrats-Inseln",
      ar: "قارب شراعي عند غروب الشمس بالقرب من جزر مالغراتس"
    },
    category: "sailing",
    placement: "explore",
    location: "Malgrats",
    publicationStatus: "published"
  },
  {
    id: "mal-img-004",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797707/DC645AB5-246C-40DD-A069-2916400F193E-48BB5C06-315D-4BC0-938F-70EA2CFE45D1_gglckw.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797707/DC645AB5-246C-40DD-A069-2916400F193E-48BB5C06-315D-4BC0-938F-70EA2CFE45D1_gglckw.jpg",
    title: "Rocky Coastline",
    alt: {
      en: "Rocky coastal cliffs along the Mallorca shore",
      es: "Acantilados rocosos a lo largo de la costa de Mallorca",
      de: "Felsige Klippen entlang der Küste Mallorcas",
      ar: "منحدرات صخرية على طول ساحل مايوركا"
    },
    category: "viewpoint",
    placement: "explore",
    publicationStatus: "published"
  },
  {
    id: "mal-img-005",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797703/IMG_7509_ik4dg6.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797703/IMG_7509_ik4dg6.jpg",
    title: "Ibiza from Mallorca",
    alt: {
      en: "View of Ibiza from the Mallorca coast at sunset",
      es: "Vista de Ibiza desde la costa de Mallorca al atardecer",
      de: "Blick auf Ibiza von der Küste Mallorcas bei Sonnenuntergang",
      ar: "منظر إيبيزا من ساحل مايوركا عند غروب الشمس"
    },
    category: "viewpoint",
    placement: "explore",
    publicationStatus: "published"
  },
  {
    id: "mal-img-006",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797692/IMG_9853_iwl12b.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797692/IMG_9853_iwl12b.jpg",
    title: "Magaluf Sunrise",
    alt: {
      en: "Early morning sunrise over Magaluf",
      es: "Amanecer temprano sobre Magaluf",
      de: "Früher Sonnenaufgang über Magaluf",
      ar: "شروق الشمس المبكر فوق ماغالوف"
    },
    category: "sunset",
    placement: "discover",
    location: "Magaluf",
    publicationStatus: "published"
  },
  {
    id: "mal-img-007",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797671/IMG_1821_qlbo67.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797671/IMG_1821_qlbo67.jpg",
    title: "Sunset Bay with Sailboats",
    alt: {
      en: "Golden sunset over a bay with anchored sailboats",
      es: "Atardecer dorado sobre una bahía con veleros anclados",
      de: "Goldener Sonnenuntergang über einer Bucht mit verankerten Segelbooten",
      ar: "غروب شمس ذهبي فوق خليج مع قوارب شراعية راسية"
    },
    category: "sailing",
    placement: "gallery",
    location: "Palmanova",
    publicationStatus: "published"
  },
  {
    id: "mal-img-008",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797663/IMG_0661_mrudbg.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797663/IMG_0661_mrudbg.jpg",
    title: "Marina at Dusk",
    alt: {
      en: "Harbor marina with moored boats at dusk",
      es: "Puerto deportivo con barcos amarrados al anochecer",
      de: "Yachthafen mit festgemachten Booten in der Abenddämmerung",
      ar: "ميناء مع قوارب راسية عند الغسق"
    },
    category: "viewpoint",
    placement: "gallery",
    location: "Palmanova",
    publicationStatus: "published"
  },
  {
    id: "mal-img-009",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797649/IMG_4043_pu1lpj.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797649/IMG_4043_pu1lpj.jpg",
    title: "Santa Ponça Sunset",
    alt: {
      en: "Santa Ponça coastline at sunset",
      es: "Costa de Santa Ponça al atardecer",
      de: "Küste von Santa Ponça bei Sonnenuntergang",
      ar: "ساحل سانتا بونسا عند غروب الشمس"
    },
    category: "sunset",
    placement: "gallery",
    location: "Santa Ponça",
    publicationStatus: "published"
  },
  {
    id: "mal-img-010",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797644/IMG_9811_ml3yvw.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797644/IMG_9811_ml3yvw.jpg",
    title: "Sant Elm Sunset",
    alt: {
      en: "Sant Elm village and bay at sunset",
      es: "Pueblo y bahía de Sant Elm al atardecer",
      de: "Dorf und Bucht von Sant Elm bei Sonnenuntergang",
      ar: "قرية وخليج سانت إلم عند غروب الشمس"
    },
    category: "viewpoint",
    placement: "explore",
    location: "Sant Elm",
    publicationStatus: "published"
  },
  {
    id: "mal-img-011",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797628/IMG_3190_bsfqjj.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797628/IMG_3190_bsfqjj.jpg",
    title: "Dique del Oeste Sunset",
    alt: {
      en: "Dique del Oeste breakwater in Palma at sunset",
      es: "Dique del Oeste en Palma al atardecer",
      de: "Dique del Oeste Wellenbrecher in Palma bei Sonnenuntergang",
      ar: "حاجز ديكي ديل أوستي في بالما عند غروب الشمس"
    },
    category: "viewpoint",
    placement: "gallery",
    location: "Palma",
    publicationStatus: "published"
  },
  {
    id: "mal-img-012",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797625/IMG_4852_ucbaxg.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797625/IMG_4852_ucbaxg.jpg",
    title: "El Toro Sunset",
    alt: {
      en: "El Toro coastline bathed in golden sunset light",
      es: "Costa de El Toro bañada en luz dorada del atardecer",
      de: "Küste von El Toro im goldenen Sonnenuntergangslicht",
      ar: "ساحل إل تورو مغموراً بضوء غروب الشمس الذهبي"
    },
    category: "sunset",
    placement: "gallery",
    location: "El Toro",
    publicationStatus: "published"
  },
  {
    id: "mal-img-013",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797621/IMG_9416_my7cmy.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797621/IMG_9416_my7cmy.jpg",
    title: "Sunset over the Highway",
    alt: {
      en: "Sunset viewed from a Mallorca road with the coast in the distance",
      es: "Atardecer visto desde una carretera de Mallorca con la costa al fondo",
      de: "Sonnenuntergang von einer Straße auf Mallorca mit Küste im Hintergrund",
      ar: "غروب الشمس من طريق في مايوركا مع الساحل في الأفق"
    },
    category: "sunset",
    placement: "gallery",
    publicationStatus: "published"
  },
  {
    id: "mal-img-014",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797610/IMG_0711_erex5a.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797610/IMG_0711_erex5a.jpg",
    title: "Punta Negra, Son Caliu Sunset",
    alt: {
      en: "Punta Negra near Son Caliu at sunset",
      es: "Punta Negra cerca de Son Caliu al atardecer",
      de: "Punta Negra bei Son Caliu im Sonnenuntergang",
      ar: "بونتا نيغرا بالقرب من سون كاليو عند غروب الشمس"
    },
    category: "hidden-gem",
    placement: "explore",
    location: "Punta Negra",
    publicationStatus: "published"
  },
  {
    id: "mal-img-015",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797605/IMG_7276_orke9p.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797605/IMG_7276_orke9p.jpg",
    title: "Magaluf Beach at Night",
    alt: {
      en: "Magaluf Beach under night sky with lights reflected on water",
      es: "Playa de Magaluf bajo el cielo nocturno con luces reflejadas",
      de: "Strand von Magaluf bei Nacht mit Lichtreflexionen im Wasser",
      ar: "شاطئ ماغالوف تحت سماء الليل مع أضواء منعكسة على الماء"
    },
    category: "nightscape",
    placement: "gallery",
    location: "Magaluf",
    publicationStatus: "published"
  },
  {
    id: "mal-img-016",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797584/IMG_2397_sc6aem.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797584/IMG_2397_sc6aem.jpg",
    title: "Sa Dragonera Sunset",
    alt: {
      en: "Sa Dragonera island silhouetted against a vivid sunset",
      es: "Isla de Sa Dragonera silueteada contra un atardecer vívido",
      de: "Sa Dragonera Insel als Silhouette vor einem lebhaften Sonnenuntergang",
      ar: "جزيرة سا دراغونيرا كظلال أمام غروب شمس حيّ"
    },
    category: "viewpoint",
    placement: "explore",
    location: "Sa Dragonera",
    publicationStatus: "published"
  },
  {
    id: "mal-img-017",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797583/IMG_0514_mfoipk.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797583/IMG_0514_mfoipk.jpg",
    title: "El Toro Viewpoint Sunset",
    alt: {
      en: "Panoramic view from El Toro viewpoint at sunset",
      es: "Vista panorámica desde el mirador de El Toro al atardecer",
      de: "Panoramablick vom Aussichtspunkt El Toro bei Sonnenuntergang",
      ar: "منظر بانورامي من نقطة مراقبة إل تورو عند غروب الشمس"
    },
    category: "viewpoint",
    placement: "explore",
    location: "El Toro",
    publicationStatus: "published"
  },
  {
    id: "mal-img-018",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797575/91DDE83A-7633-4A37-AE90-230FE230D8B4-1860073F-D3E2-47FE-B43B-BA587606BC03_u4hdui.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797575/91DDE83A-7633-4A37-AE90-230FE230D8B4-1860073F-D3E2-47FE-B43B-BA587606BC03_u4hdui.jpg",
    title: "Cala Major at Night",
    alt: {
      en: "Cala Major shoreline illuminated at night",
      es: "Costa de Cala Major iluminada de noche",
      de: "Küste von Cala Major nachts beleuchtet",
      ar: "شاطئ كالا ماجور مضاء في الليل"
    },
    category: "nightscape",
    placement: "gallery",
    location: "Cala Major",
    publicationStatus: "published"
  },
  {
    id: "mal-img-019",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797558/IMG_7345_vneuah.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797558/IMG_7345_vneuah.jpg",
    title: "Son Marroig Temple at Sunset",
    alt: {
      en: "Son Marroig Ionic temple silhouetted against the sunset",
      es: "Templete jónico de Son Marroig silueteado contra el atardecer",
      de: "Ionischer Tempel von Son Marroig als Silhouette vor dem Sonnenuntergang",
      ar: "معبد سون ماروج الأيوني كظلال أمام غروب الشمس"
    },
    category: "viewpoint",
    placement: "explore",
    location: "Son Marroig",
    publicationStatus: "published"
  },
  {
    id: "mal-img-020",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797544/92719C79-80B4-49D2-8872-9998955B0BD1_b4zizp.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797544/92719C79-80B4-49D2-8872-9998955B0BD1_b4zizp.jpg",
    title: "Beach Umbrellas at Dusk",
    alt: {
      en: "Straw beach umbrellas on a wooden pier at dusk",
      es: "Sombrillas de paja en un muelle de madera al anochecer",
      de: "Strohschirme auf einem Holzsteg in der Abenddämmerung",
      ar: "مظلات شاطئ من القش على رصيف خشبي عند الغسق"
    },
    category: "sunset",
    placement: "gallery",
    location: "Magaluf",
    publicationStatus: "published"
  },
  {
    id: "mal-img-021",
    originalUrl: "https://res.cloudinary.com/dqje367sj/image/upload/v1797797541/25C5332F-2027-4A9D-A685-912D9C01EAF7_g2rqvl.jpg",
    cloudName: "dqje367sj",
    publicId: "v1797797541/25C5332F-2027-4A9D-A685-912D9C01EAF7_g2rqvl.jpg",
    title: "Sa Dragonera Sunset",
    alt: {
      en: "Sa Dragonera island at sunset",
      es: "Isla de Sa Dragonera al atardecer",
      de: "Insel Sa Dragonera bei Sonnenuntergang",
      ar: "جزيرة سا دراغونيرا عند غروب الشمس"
    },
    category: "viewpoint",
    placement: "gallery",
    publicationStatus: "pending-duplicate",
    duplicateOf: "mal-img-016"
  },
];

export function getPublishedDestinationPhotos(): DestinationPhoto[] {
  return destinationPhotos.filter((p) => p.publicationStatus === "published");
}

export function getPhotosByPlacement(placement: DestinationPhoto["placement"]): DestinationPhoto[] {
  return getPublishedDestinationPhotos().filter((p) => p.placement === placement);
}

export function getPhotosByCategory(category: DestinationPhoto["category"]): DestinationPhoto[] {
  return getPublishedDestinationPhotos().filter((p) => p.category === category);
}
