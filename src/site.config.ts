/**
 * Configuración del sitio — Restaurante TOTAL ($12,000).
 * Multi-page con 8 landings de categorías de menú, landing de catering B2B,
 * reservas con calendario, bot conversacional, blog, GSAP+Lottie, sitemap ~20 URLs.
 *
 * EDITABLE (CMS): Este archivo es el "CMS" del sitio. Todo lo que tocas aquí
 * se refleja inmediatamente en el template. Menú, horarios, reservas, catering,
 * blog, testimonios, premios… viven todos aquí.
 */

export type MenuItem = {
  name: string;
  description: string;
  price: string;           // "$180"
  tags?: ("vegetariano" | "vegano" | "sin-gluten" | "picante" | "nuevo" | "popular" | "chef")[];
  imageUrl?: string;
  allergens?: string[];    // ["lácteos","gluten","mariscos"]
};

export type MenuCategory = {
  slug: string;            // para /menu/:slug — EJ: "entradas"
  title: string;
  icon: string;
  // SEO landing por categoría
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroImage: string;
  seoContent: string;      // párrafos separados por \n\n
  items: MenuItem[];
  relatedSlugs?: string[];
};

export type WhyUsItem = {
  title: string;
  description: string;
  icon: string;
};

export type ReservationStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  source?: string;         // "Google" | "TripAdvisor"
};

export type BusinessHours = {
  label: string;
  hours: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type Award = {
  name: string;
  year: string;
  logoUrl?: string;
};

export type Partner = {
  name: string;
  logoUrl?: string;
  description?: string;
};

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  coverUrl: string;
  content: string;
  tags?: string[];
};

export type GoogleReviewsBadge = {
  rating: number;
  reviewCount: number;
  profileUrl: string;
};

export type Chef = {
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
};

export type EventType = {
  name: string;            // "Boda"
  icon: string;
  description: string;
  capacity: string;        // "hasta 200 invitados"
  priceFrom?: string;
};

export type CateringCase = {
  client: string;
  event: string;           // "Boda civil"
  guests: number;
  testimonial: string;
  imageUrl?: string;
};

export type CateringConfig = {
  enabled: boolean;
  headline: string;
  subheadline: string;
  eventTypes: EventType[];
  benefits: { title: string; description: string; icon: string }[];
  cases: CateringCase[];
};

export type ReservationBotFlow = {
  id: string;
  label: string;           // texto del botón rápido
  message: string;         // mensaje prellenado al abrir WhatsApp
};

export type ReservationBotConfig = {
  enabled: boolean;
  welcomeMessage: string;
  quickReplies: ReservationBotFlow[];
};

export type BookingSlot = {
  label: string;           // "Comida", "Cena temprana"…
  times: string[];         // ["13:00","13:30","14:00",…]
};

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    shortDescription: string;
    logoUrl?: string;
    yearsExperience?: number;
    cuisineType: string;             // "Yucateca contemporánea"
    priceRange: string;              // "$$" | "$$$"
  };
  legal: {
    companyLegalName: string;
    rfc?: string;
    privacyContactEmail: string;
  };
  theme: {
    brand: string;
    brandDark: string;
    brandLight: string;
    accent: string;
  };
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    phone: string;
    email: string;
    address: string;
    googleMapsEmbed: string;
    googleMapsLink: string;
    opentableUrl?: string;
    menuPdfUrl?: string;             // carta descargable
  };
  philosophy?: {
    eyebrow: string;
    title: string;
    body: string;
    imageUrl: string;
    ctaLabel: string;
  };
  chef?: Chef;
  hours: BusinessHours[];
  menu: MenuCategory[];              // EDITABLE AQUÍ — este es el "CMS" del menú
  whyUs: WhyUsItem[];
  reservationSteps: ReservationStep[];   // pasos del proceso de reserva
  awards: Award[];                    // premios / prensa (antes "brands")
  partners: Partner[];                // aliados / certificaciones (antes "insurances")
  timeline: TimelineEvent[];          // historia del restaurante
  gallery: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: Stat[];
  reservations: {
    enabled: boolean;
    minGuests: number;
    maxGuests: number;
    advanceHours: number;
    policyText: string;
    slots: BookingSlot[];            // slots horarios disponibles
  };
  blog: BlogPost[];
  googleReviews: GoogleReviewsBadge;
  siteUrl: string;
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
  };
  catering: CateringConfig;
  reservationBot: ReservationBotConfig;
};

// ====================================================================
// EDITABLE AQUÍ (CMS) — TODO el contenido del sitio vive en este objeto.
// ====================================================================
export const siteConfig: SiteConfig = {
  business: {
    name: "La Chaya Maya",
    tagline: "Sabores auténticos de Yucatán",
    shortDescription:
      "Cocina yucateca tradicional en el corazón de Mérida. Recetas de generaciones, ingredientes locales y un ambiente que abraza.",
    yearsExperience: 15,
    cuisineType: "Yucateca contemporánea",
    priceRange: "$$",
  },
  legal: {
    companyLegalName: "La Chaya Maya S.A. de C.V.",
    rfc: "CHM000000XX0",
    privacyContactEmail: "privacidad@lachayamaya.mx",
  },
  theme: {
    brand: "#7c2d12",        // bordeaux cálido
    brandDark: "#431407",
    brandLight: "#9a3412",
    accent: "#f59e0b",       // ámbar / dorado
  },
  contact: {
    whatsapp: "529991894671",
    whatsappDisplay: "+52 999 189 4671",
    phone: "999 189 4671",
    email: "reservas@lachayamaya.mx",
    address: "Calle 55 #510 x 60 y 62, Centro, Mérida, Yucatán",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3727.2!2d-89.616!3d20.967!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDU4JzAxLjIiTiA4OcKwMzYnNTcuNiJX!5e0!3m2!1ses!2smx!4v1700000000000",
    googleMapsLink: "https://maps.google.com/?q=Merida+Yucatan",
    opentableUrl: "https://www.opentable.com.mx/r/la-chaya-maya-merida",
    menuPdfUrl: "/carta-la-chaya-maya.pdf",
  },
  philosophy: {
    eyebrow: "Un",
    title: "Estado de Ánimo",
    body: "Nuestra filosofía de servicio al cliente, en un ambiente de arquitectura tradicional enmarcada por los patios y palmas de una hacienda del siglo XIX, nos ha inspirado desde 2010 a la fecha, en que hemos recibido a más de 45,000 comensales, con recetas clásicas y novedosas de la alta cocina yucateca.",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    ctaLabel: "Reserva tu Mesa",
  },
  chef: {
    name: "Ana Sánchez",
    title: "Chef Ejecutiva",
    bio: "Nacida y criada en Mérida, Ana estudió en el Centro Culinario Ambrosía y se especializó en cocina regional yucateca bajo la tutela de Roberto Solís. Lleva el timón de la cocina desde 2018.",
    photoUrl: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80",
  },
  hours: [
    { label: "Lun - Jue", hours: "1:00 PM – 11:00 PM" },
    { label: "Vie - Sáb", hours: "1:00 PM – 12:00 AM" },
    { label: "Domingo", hours: "1:00 PM – 10:00 PM" },
  ],

  // ===========================================================
  // MENÚ — EDITABLE (CMS) — cada categoría es /menu/:slug
  // ===========================================================
  menu: [
    {
      slug: "entradas",
      title: "Entradas",
      icon: "bowl",
      metaTitle: "Entradas Yucatecas en Mérida | La Chaya Maya",
      metaDescription:
        "Panuchos, salbutes, sopa de lima y queso relleno. Entradas yucatecas auténticas en el corazón de Mérida. Reserva online.",
      heroHeadline: "El sabor de Yucatán en el primer bocado",
      heroImage: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&q=80",
      seoContent: `La entrada es la primera carta de amor al comensal. En La Chaya Maya seleccionamos recetas que han acompañado generaciones de familias yucatecas: panuchos crujientes rellenos de frijol negro, salbutes inflados al comal, la emblemática sopa de lima con tortilla frita y el barroco queso relleno bañado en kol y salsa blanca.

Cada entrada se elabora al momento con ingredientes del mercado Lucas de Gálvez: cilantro, lima yucateca, chile habanero tatemado, cebolla morada curada con naranja agria. La cochinita pibil de nuestros panuchos se marina 24 horas en recado rojo y se cocina en horno de tierra envuelta en hoja de plátano.

Recomendamos compartir 2-3 entradas entre la mesa antes de llegar al plato principal. Nuestros meseros te sugieren maridajes con agua de chaya, xtabentún o cervezas artesanales locales.`,
      items: [
        { name: "Sopa de lima", description: "Caldo de pollo con lima, tortilla crujiente y pimiento.", price: "$120", tags: ["popular"], allergens: ["gluten"] },
        { name: "Panuchos de cochinita", description: "Tortilla rellena de frijol, cochinita pibil y cebolla morada.", price: "$145", tags: ["popular"], allergens: ["gluten"] },
        { name: "Queso relleno", description: "Edam relleno de picadillo, bañado en salsa blanca y kol.", price: "$210", tags: ["chef"], allergens: ["lácteos","gluten"] },
        { name: "Salbutes de pavo", description: "Tortilla inflada con pavo al pibil, lechuga y aguacate.", price: "$130", allergens: ["gluten"] },
        { name: "Sikil pak", description: "Paté de pepita de calabaza con tomate tatemado. Con totopos.", price: "$110", tags: ["vegetariano"], allergens: ["gluten"] },
        { name: "Brazo de reina", description: "Tamal de chaya, pepita y huevo duro, con salsa de tomate.", price: "$135", tags: ["vegetariano","nuevo"] },
      ],
      relatedSlugs: ["principales","bebidas"],
    },
    {
      slug: "principales",
      title: "Platos principales",
      icon: "plate",
      metaTitle: "Cochinita Pibil y Principales Yucatecos | La Chaya Maya",
      metaDescription:
        "Cochinita pibil, pollo pibil, tikin xic y relleno negro. Platos principales yucatecos horneados en hoja de plátano. Reserva en Mérida.",
      heroHeadline: "Horneado en hoja de plátano, como marca la tradición",
      heroImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80",
      seoContent: `El plato principal en la cocina yucateca es una ceremonia lenta. La cochinita pibil de La Chaya Maya se marina durante 24 horas en un recado rojo molido en metate: achiote, naranja agria, pimienta gorda, comino, orégano yucateco y sal de Celestún. Se envuelve en hoja de plátano y se cocina en horno de tierra (píib) por 6 horas hasta que la carne se deshace.

El pescado tikin xic — tradicionalmente mero o huachinango — se marina en achiote y naranja agria, y se asa a la leña. El relleno negro, un platillo ceremonial, lleva chiles tatemados hasta ennegrecerlos, lo que da su color característico y sabor ahumado profundo.

Acompañamos todos los platos con frijol kabax, arroz blanco, cebolla morada curada y tortillas hechas a mano. Para el comensal vegetariano, los papadzules — tortillas bañadas en salsa de pepita y rellenas de huevo — son un clásico imprescindible.`,
      items: [
        { name: "Cochinita pibil", description: "Cerdo marinado en recado rojo, cocinado en horno de tierra. Acompañado de frijol, arroz y cebolla curada.", price: "$280", tags: ["popular","chef"] },
        { name: "Pollo pibil", description: "Pollo marinado en achiote envuelto en hoja de plátano.", price: "$240" },
        { name: "Pescado tikin xic", description: "Filete marinado en achiote y naranja agria, asado a la leña.", price: "$320" },
        { name: "Relleno negro", description: "Pavo en salsa de chiles tatemados y especias.", price: "$295", tags: ["picante"] },
        { name: "Papadzules", description: "Tortillas rellenas de huevo, bañadas en salsa de pepita.", price: "$195", tags: ["vegetariano"] },
        { name: "Poc chuc", description: "Cerdo marinado en naranja agria, asado a la parrilla. Con chiltomate y frijol colado.", price: "$260", tags: ["popular"] },
        { name: "Longaniza de Valladolid", description: "Longaniza ahumada artesanal, con naranja agria y tortillas.", price: "$230" },
        { name: "Escabeche oriental", description: "Pavo en caldo agrio con chile xcatic y cebolla morada.", price: "$270", tags: ["picante"] },
      ],
      relatedSlugs: ["entradas","postres","bebidas"],
    },
    {
      slug: "postres",
      title: "Postres",
      icon: "cake",
      metaTitle: "Postres Yucatecos: Marquesita, Caballero Pobre | La Chaya Maya",
      metaDescription:
        "Marquesita con cajeta, caballero pobre, flan de coco y papaya con miel. Postres tradicionales yucatecos en Mérida.",
      heroHeadline: "El dulce final que sí cierra la experiencia",
      heroImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1600&q=80",
      seoContent: `Yucatán tiene una tradición dulce que mezcla el mestizaje español, el ingenio maya y los ingredientes locales: miel melipona, coco, papaya en almíbar, calabaza, yuca. Cada postre cuenta una parte de esa historia.

La marquesita —originalmente un antojo callejero de Mérida— la servimos como postre de mesa: crepa crujiente enrollada con queso de bola Edam y bañada en cajeta. El caballero pobre, pan francés bañado en almíbar de miel yucateca, es una receta del Mérida del siglo XIX.

También ofrecemos opciones menos conocidas pero deliciosas: dulce de papaya en conserva, carlotas de limón yucateco, sorbete de chaya y xtabentún. Todos nuestros postres son libres de aditivos; usamos miel real, azúcar mascabado y frutas de temporada.`,
      items: [
        { name: "Marquesita dulce", description: "Crepa crujiente con queso de bola y cajeta.", price: "$95", tags: ["popular"], allergens: ["lácteos","gluten"] },
        { name: "Caballero pobre", description: "Pan francés bañado en almíbar de miel yucateca.", price: "$110", allergens: ["gluten","huevo"] },
        { name: "Flan de coco", description: "Flan casero con coco rallado y caramelo natural.", price: "$95", allergens: ["lácteos","huevo"] },
        { name: "Dulce de papaya", description: "Papaya en almíbar con queso crema y ralladura de limón.", price: "$105", tags: ["vegetariano"], allergens: ["lácteos"] },
        { name: "Sorbete de chaya y xtabentún", description: "Sorbete artesanal con licor yucateco.", price: "$120", tags: ["chef","nuevo"] },
      ],
      relatedSlugs: ["bebidas","especiales-temporada"],
    },
    {
      slug: "bebidas",
      title: "Bebidas",
      icon: "glass",
      metaTitle: "Xtabentún, Agua de Chaya, Mezcal | Bebidas La Chaya Maya",
      metaDescription:
        "Xtabentún artesanal, agua de chaya, horchata y coctelería con mezcal yucateco. Carta de bebidas en Mérida.",
      heroHeadline: "La bebida correcta transforma el platillo",
      heroImage: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1600&q=80",
      seoContent: `Una cocina con personalidad pide bebidas que la acompañen al nivel. Nuestra carta de bebidas abre con las aguas frescas tradicionales: chaya con piña (refrescante y ligeramente medicinal), horchata de arroz con canela, jamaica con hibisco y agua de pepita de calabaza.

En la sección de alcoholes tenemos la mayor selección de xtabentún de Mérida, el licor yucateco de anís y miel melipona. Lo servimos helado, en cocteles (Margarita Maya, Haxicana) o de sobremesa. También manejamos mezcal artesanal de Oaxaca y Yucatán, cerveza artesanal yucateca (Patito, Ceibah, Mayaland), y una pequeña carta de vinos mexicanos de Baja California.

Para maridajes recomendamos: agua de chaya con entradas, xtabentún con postres, cerveza artesanal con cochinita, mezcal con poc chuc. Nuestro sommelier está disponible para sugerencias a la mesa.`,
      items: [
        { name: "Agua de chaya con piña", description: "Refrescante y muy yucateca. Sin azúcar añadida.", price: "$60", tags: ["popular","vegano"] },
        { name: "Horchata de arroz", description: "Tradicional, espolvoreada con canela.", price: "$60", allergens: ["lácteos"] },
        { name: "Xtabentún", description: "Licor de anís y miel, servido helado. Trago yucateco por excelencia.", price: "$130", tags: ["chef"] },
        { name: "Margarita maya", description: "Margarita con xtabentún, chile habanero y sal de Celestún.", price: "$180", tags: ["picante","nuevo"] },
        { name: "Cerveza artesanal yucateca", description: "Selección de cervecerías locales. Pregunta por disponibilidad.", price: "$95" },
        { name: "Mezcal yucateco", description: "Mezcal artesanal de agaves locales, servido con naranja y sal de gusano.", price: "$160" },
      ],
      relatedSlugs: ["principales","postres"],
    },
    {
      slug: "desayunos",
      title: "Desayunos",
      icon: "bowl",
      metaTitle: "Desayunos Yucatecos: Huevos Motuleños, Chilaquiles | La Chaya Maya",
      metaDescription:
        "Huevos motuleños, chilaquiles de cochinita, pan de elote y café. Desayunos yucatecos en Mérida. Reserva mesa.",
      heroHeadline: "Empieza el día con Yucatán en el plato",
      heroImage: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1600&q=80",
      seoContent: `El desayuno yucateco es generoso y con mucha personalidad. Los huevos motuleños —originarios del pueblo de Motul— son huevos estrellados sobre tortilla frita y frijol negro, coronados con jamón, queso, chícharos, plátano macho frito y salsa de tomate. Una sola orden llena por completo la vista y el estómago.

Nuestros chilaquiles los bañamos en salsa de cochinita (en lugar de verde o roja tradicional) y los gratinamos con queso chihuahua. Los acompañamos con frijol refrito y crema de rancho. Para el lado dulce, el pan de elote casero se sirve con café yucateco (mezcla de arábica y xtabentún).

Servimos desayunos sábados y domingos de 9 AM a 1 PM. Bajo reserva para grupos en días de semana.`,
      items: [
        { name: "Huevos motuleños", description: "Clásico yucateco con tortilla, frijol, jamón, queso, plátano y salsa.", price: "$165", tags: ["popular"], allergens: ["huevo","lácteos","gluten"] },
        { name: "Chilaquiles de cochinita", description: "Totopos bañados en salsa de cochinita pibil, gratinados con queso.", price: "$185", tags: ["chef"], allergens: ["lácteos","gluten"] },
        { name: "Huevos a la mexicana con chaya", description: "Huevos revueltos con chaya, tomate y cebolla. Con frijol colado.", price: "$140", tags: ["vegetariano"], allergens: ["huevo"] },
        { name: "Pan de elote", description: "Pan casero de elote tierno, servido tibio con crema y miel.", price: "$95", tags: ["vegetariano"], allergens: ["gluten","lácteos","huevo"] },
        { name: "Café yucateco", description: "Café americano con toque de xtabentún y canela.", price: "$55" },
      ],
      relatedSlugs: ["principales","bebidas"],
    },
    {
      slug: "tacos-antojitos",
      title: "Tacos y antojitos",
      icon: "plate",
      metaTitle: "Tacos de Cochinita, Antojitos Yucatecos | La Chaya Maya",
      metaDescription:
        "Tacos de cochinita, castacán, lechón al horno y empanadas. Antojitos yucatecos auténticos en Mérida.",
      heroHeadline: "La cocina callejera de Yucatán, bien hecha",
      heroImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80",
      seoContent: `En cada esquina de Mérida hay un puesto de cochinita, lechón o castacán (chicharrón de puerco yucateco). Nosotros tomamos esa tradición de cocina callejera y la servimos con ingredientes del mercado Lucas de Gálvez y técnicas más precisas.

Los tacos de cochinita los servimos con tortilla de maíz azul hecha al momento, cebolla morada curada en naranja agria y chile habanero tatemado aparte. El castacán —chicharrón frito en su propia grasa— se sirve con guacamole y salsa de x'ni-pek. El lechón al horno de tierra (domingos solamente) es un platillo familiar para compartir.

Las empanadas yucatecas, rellenas de cazón con epazote o chaya con queso, son perfectas para un antojo a media tarde. Todo acompañado de frijol colado y salsas de la casa.`,
      items: [
        { name: "Tacos de cochinita (orden de 3)", description: "Cochinita pibil en tortilla azul con cebolla curada y habanero.", price: "$165", tags: ["popular"] },
        { name: "Tacos de castacán (orden de 3)", description: "Chicharrón yucateco con guacamole y salsa x'ni-pek.", price: "$180", tags: ["picante"] },
        { name: "Lechón al horno de tierra", description: "Lechón entero cocinado en píib. Solo domingos, orden para 2-3 personas.", price: "$450", tags: ["chef"] },
        { name: "Empanadas de cazón", description: "Masa de maíz rellena de cazón con epazote. Orden de 2.", price: "$140" },
        { name: "Empanadas de chaya y queso", description: "Rellenas de chaya con queso de bola. Orden de 2.", price: "$125", tags: ["vegetariano"], allergens: ["lácteos","gluten"] },
      ],
      relatedSlugs: ["principales","entradas","bebidas"],
    },
    {
      slug: "especiales-temporada",
      title: "Especiales de temporada",
      icon: "leaf",
      metaTitle: "Menú de Temporada — Mukbilpollo, Pib | La Chaya Maya",
      metaDescription:
        "Platillos de temporada yucateca: mukbilpollo para Hanal Pixán, pan de muerto, calabaza en tacha. Solo disponibles en fechas específicas.",
      heroHeadline: "Lo que está en temporada, lo que no se puede perder",
      heroImage: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80",
      seoContent: `Yucatán tiene tradiciones culinarias ligadas al calendario: el mukbilpollo durante Hanal Pixán (Día de Muertos), la calabaza en tacha en otoño, el pan de cazón durante la veda, las moras en lluvia de mayo.

Nuestro menú de temporada cambia 4 veces al año según la cosecha del mercado y las tradiciones locales. Durante octubre-noviembre servimos mukbilpollo (tamal horneado en píib con pollo y cerdo), pib vegetariano (con chaya, calabaza y epazote) y pan de muerto yucateco con ajonjolí.

En primavera llegan los xcatic rellenos, los frijoles nuevos con pepita y los sorbetes de fruta de temporada. En verano, moras silvestres de la sierra, papaya en tacha y mamey. En invierno, escabeche de pavo y dulce de calabaza.

Suscríbete a nuestro newsletter para enterarte cuando aparece un nuevo platillo de temporada.`,
      items: [
        { name: "Mukbilpollo (oct-nov)", description: "Tamal horneado en píib con pollo y cerdo, hoja de plátano.", price: "$320", tags: ["chef","nuevo"] },
        { name: "Pib vegetariano (oct-nov)", description: "Mukbil con chaya, calabaza y epazote. Cocido en horno de tierra.", price: "$260", tags: ["vegetariano","nuevo"] },
        { name: "Calabaza en tacha", description: "Postre de calabaza con piloncillo, canela y guayaba.", price: "$105", tags: ["vegetariano"] },
        { name: "Pan de muerto yucateco", description: "Con ajonjolí y anís. Solo octubre-noviembre.", price: "$85", tags: ["vegetariano"], allergens: ["gluten","huevo","lácteos"] },
      ],
      relatedSlugs: ["principales","postres"],
    },
    {
      slug: "menu-infantil",
      title: "Menú infantil",
      icon: "heart",
      metaTitle: "Menú Infantil en La Chaya Maya Mérida",
      metaDescription:
        "Menú infantil con quesadillas, milanesa, pasta y postre. Los niños comen gratis los domingos de 1 a 4 PM. Reserva familiar.",
      heroHeadline: "Los niños son parte del ritual",
      heroImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=80",
      seoContent: `Entendemos que salir a comer con niños puede ser un reto. En La Chaya Maya tratamos a los niños como comensales, no como interrupciones. Nuestro menú infantil tiene opciones simples, sanas y divertidas, con porciones adecuadas para edades 3-12.

Cada plato infantil incluye agua natural o agua de chaya, postre pequeño (helado de vainilla o paleta de fruta) y una mini marquesita de regalo. Tenemos sillas para bebé, cambiador en el baño y área de juegos en el patio los domingos de 2 a 5 PM.

Domingos: los niños menores de 10 años comen gratis acompañando a un adulto entre 1 PM y 4 PM. Hasta 2 niños por adulto.`,
      items: [
        { name: "Quesadillas con frijol", description: "Tortilla de harina, queso y frijol. Con papa gajo.", price: "$85", tags: ["vegetariano"], allergens: ["gluten","lácteos"] },
        { name: "Mini milanesa con arroz", description: "Milanesa de pollo, arroz blanco y ensalada.", price: "$120", allergens: ["gluten","huevo"] },
        { name: "Pasta con mantequilla y queso", description: "Spaghetti simple para niños.", price: "$90", tags: ["vegetariano"], allergens: ["gluten","lácteos"] },
        { name: "Mini marquesita de regalo", description: "Incluida con cualquier plato infantil.", price: "Gratis", tags: ["popular"] },
      ],
      relatedSlugs: ["postres","bebidas"],
    },
  ],

  whyUs: [
    {
      title: "Recetas de generaciones",
      description: "Nuestros platillos siguen las recetas originales de Doña Marta, abuela fundadora del restaurante.",
      icon: "heart",
    },
    {
      title: "Ingredientes locales",
      description: "Trabajamos con productores yucatecos: miel, cítricos, chaya, chile habanero y cochino de Valladolid.",
      icon: "leaf",
    },
    {
      title: "Ambiente auténtico",
      description: "Hacienda restaurada del siglo XIX con patio interior, palmas y música tradicional en vivo los fines de semana.",
      icon: "star",
    },
    {
      title: "Premiados",
      description: "Reconocimiento de la Guía México Gastronómico 2024 y mención en TripAdvisor Travelers' Choice.",
      icon: "award",
    },
  ],

  reservationSteps: [
    { title: "Elige fecha y hora", description: "Usa nuestro calendario o escríbenos por WhatsApp." },
    { title: "Confírmanos detalles", description: "Número de comensales, ocasión especial, alergias o requerimientos." },
    { title: "Recibe confirmación", description: "Te confirmamos disponibilidad en minutos por WhatsApp." },
    { title: "Disfruta tu mesa", description: "Te recibimos a tiempo, con el lugar listo según tus preferencias." },
  ],

  awards: [
    { name: "Guía México Gastronómico 2024", year: "2024" },
    { name: "TripAdvisor Travelers' Choice", year: "2023" },
    { name: "50 Best Discovery", year: "2023" },
    { name: "Revista Food & Travel", year: "2022" },
    { name: "Gourmet de México", year: "2021" },
    { name: "Culinary Vanguard", year: "2020" },
  ],

  partners: [
    { name: "Slow Food Yucatán", description: "Movimiento de comida tradicional y sustentable." },
    { name: "Miel Melipona Yucatán", description: "Cooperativa de apicultores mayas." },
    { name: "Mercado Lucas de Gálvez", description: "Proveeduría diaria de frutas y verduras." },
    { name: "Cerveceria Patito", description: "Cerveza artesanal yucateca." },
    { name: "Consejo Culinario Mexicano", description: "Certificación de cocina tradicional." },
    { name: "Distintivo H Yucatán", description: "Gobierno federal — higiene y manejo de alimentos." },
  ],

  timeline: [
    { year: "2010", title: "Doña Marta abre la cocina", description: "Una pequeña casona familiar con 8 mesas en el centro de Mérida." },
    { year: "2013", title: "Primer reconocimiento", description: "Premio a la mejor cochinita pibil tradicional por la Guía de Cocina Mexicana." },
    { year: "2016", title: "Ampliación a la hacienda", description: "Mudanza a la hacienda restaurada del siglo XIX con patio y palmas." },
    { year: "2019", title: "La chef Ana Sánchez toma la cocina", description: "Nueva generación, mismas recetas. Se renueva la carta de temporada." },
    { year: "2022", title: "50 Best Discovery", description: "Reconocimiento internacional como uno de los mejores restaurantes regionales de México." },
    { year: "2025", title: "15 años y 45,000 comensales", description: "Celebramos una década y media recibiendo a familias de Yucatán y del mundo." },
  ],

  gallery: [
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200",
    "https://images.unsplash.com/photo-1574484184081-afea8a62f9c6?w=1200",
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200",
    "https://images.unsplash.com/photo-1543332164-6e82f355badc?w=1200",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
    "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200",
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200",
  ],

  testimonials: [
    { name: "María González", text: "La cochinita es la mejor que he probado fuera de casa de mi abuela. El ambiente es mágico.", rating: 5, source: "Google" },
    { name: "Roberto Salazar", text: "Visita obligada en Mérida. La atención es impecable y los precios justos para la calidad.", rating: 5, source: "TripAdvisor" },
    { name: "Lucía Ramírez", text: "Fui con mi familia de EUA y todos quedaron encantados. La sopa de lima vale el viaje.", rating: 5, source: "Google" },
  ],

  stats: [
    { label: "Años de tradición", value: 15, suffix: "+" },
    { label: "Comensales felices", value: 45000, suffix: "+" },
    { label: "Platillos en carta", value: 58, suffix: "" },
    { label: "Eventos al año", value: 120, suffix: "+" },
  ],

  reservations: {
    enabled: true,
    minGuests: 1,
    maxGuests: 20,
    advanceHours: 2,
    policyText:
      "Las reservas se confirman por WhatsApp. Para grupos de +8 personas y eventos privados llámanos directo para ofrecerte el mejor salón.",
    slots: [
      { label: "Comida", times: ["13:00","13:30","14:00","14:30","15:00","15:30","16:00"] },
      { label: "Cena temprana", times: ["18:00","18:30","19:00","19:30"] },
      { label: "Cena", times: ["20:00","20:30","21:00","21:30","22:00"] },
    ],
  },

  blog: [
    {
      slug: "historia-cochinita-pibil",
      title: "La verdadera historia de la cochinita pibil yucateca",
      excerpt: "Del horno de tierra maya hasta la mesa moderna: un recorrido por 500 años de tradición culinaria.",
      date: "2026-04-10",
      readingMinutes: 7,
      coverUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80",
      tags: ["tradición","recetas"],
      content: `La cochinita pibil es, quizá, el platillo más emblemático de Yucatán. Su nombre ya cuenta su historia: "cochinita" por el cerdo pequeño, "pibil" del maya "píib" que significa horno de tierra. La técnica de cocinar en píib —cavando un hueco, calentando piedras con fuego de leña, colocando la carne envuelta en hoja de plátano y tapando con tierra— es prehispánica. Originalmente se cocinaba venado, faisán y pavo silvestre.

Cuando los españoles llegaron a la península en el siglo XVI, introdujeron el cerdo. Los cocineros mayas adaptaron sus técnicas a la nueva proteína, y junto con el achiote —un ingrediente ya usado como pintura corporal y medicina— nació la receta que hoy conocemos. El achiote le da ese característico color rojizo y un sabor terroso, ligeramente dulce, con notas a pimienta y nuez moscada.

La marinada tradicional incluye achiote, naranja agria, ajo, comino, pimienta gorda, orégano yucateco y sal. En La Chaya Maya molemos los ingredientes en metate de piedra volcánica —como se hacía hace siglos— y marinamos la carne 24 horas antes de hornear.

El acompañamiento clásico es imperdible: cebolla morada curada en naranja agria y chile habanero tatemado aparte (porque el picante en Yucatán siempre se sirve por fuera, nunca en la carne). Tortillas de maíz recién hechas, frijol negro kabax y un vaso de agua de chaya. La cochinita no se come sola; es una experiencia que coordina 4-5 elementos en cada bocado.

Si vienes a Mérida, busca cochinitas hechas en horno de tierra real (no en olla). En nuestra casa la hacemos cada domingo en el píib del patio trasero. Reservar con anticipación porque a las 3 PM suele estar agotada.`,
    },
    {
      slug: "maridaje-yucateco-xtabentun",
      title: "Guía de maridaje: qué beber con cada platillo yucateco",
      excerpt: "Agua de chaya con entradas, xtabentún con postres, mezcal con poc chuc. Una guía práctica del sommelier.",
      date: "2026-03-22",
      readingMinutes: 5,
      coverUrl: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1600&q=80",
      tags: ["bebidas","maridaje"],
      content: `Un buen maridaje no es complicado: es encontrar el balance entre intensidad del platillo y intensidad de la bebida. En la cocina yucateca, llena de especias, ahumados y notas cítricas, las reglas clásicas del vino europeo no siempre aplican. Aquí va una guía que usamos nosotros en La Chaya Maya.

Con entradas ligeras (sopa de lima, salbutes, sikil pak) funciona perfecto el agua de chaya con piña o la horchata. Son bebidas refrescantes que no compiten con el platillo y preparan el paladar. Si quieres algo con alcohol, una cerveza clara tipo Pilsner o una Pilsner artesanal yucateca (Patito Lager) son ideales.

Con la cochinita pibil y los platos horneados (pollo pibil, tikin xic) recomendamos cerveza obscura tipo Porter o Stout, o mezcal artesanal servido con naranja. La cerveza obscura complementa el ahumado, el mezcal limpia el paladar entre bocados. Un vino tinto mexicano ligero (Nebbiolo de Baja) también funciona, pero debe estar frío (14-16°C).

Con poc chuc y platos a la parrilla pide mezcal artesanal directo. El poc chuc, al estar marinado en naranja agria y asado, tiene notas cítricas y ahumadas que el mezcal amplifica. Nada como cerrar los ojos y sentir ese golpe de humo yucateco.

Con postres el rey absoluto es el xtabentún. Servido muy frío (como shot o con cubo), su dulzura con notas de anís y miel redondea cualquier postre tradicional. La marquesita con xtabentún es uno de esos placeres que justifican el viaje a Yucatán.

Ven y te asesoramos en mesa. Nuestro sommelier cuenta con la mejor selección de xtabentún y mezcal de todo el centro de Mérida.`,
    },
  ],

  googleReviews: {
    rating: 4.9,
    reviewCount: 842,
    profileUrl: "https://www.google.com/search?q=la+chaya+maya+merida",
  },

  siteUrl: "https://lachayamaya.mx",

  faqs: [
    {
      question: "¿Necesito reservar?",
      answer:
        "Recomendado viernes, sábado y domingo. Puedes reservar por WhatsApp o con nuestro calendario online. Para grupos mayores a 8 personas siempre es necesario reservar.",
    },
    {
      question: "¿Tienen opciones vegetarianas o veganas?",
      answer:
        "Sí. Marcamos claramente en el menú los platillos vegetarianos y veganos. Avísanos al reservar si tienes alergias o dietas especiales.",
    },
    {
      question: "¿Aceptan tarjeta?",
      answer:
        "Aceptamos Visa, Mastercard y American Express. También efectivo y transferencia. No manejamos propinas en la cuenta; van directo al mesero.",
    },
    {
      question: "¿Hay estacionamiento?",
      answer:
        "Contamos con valet parking gratuito a partir de las 7 PM. Durante el día hay estacionamiento público a una cuadra.",
    },
    {
      question: "¿Se puede privatizar el restaurante para eventos?",
      answer:
        "Sí, manejamos eventos privados, bodas, cenas corporativas y catering a domicilio. Visita nuestra página de Catering o escríbenos por WhatsApp con fecha y número de invitados.",
    },
    {
      question: "¿Los niños son bienvenidos?",
      answer:
        "Por supuesto. Tenemos menú infantil dedicado, sillas para bebé y área de juegos los domingos. Los niños menores de 10 años comen gratis los domingos de 1 a 4 PM acompañando a un adulto.",
    },
    {
      question: "¿Puedo descargar la carta en PDF?",
      answer:
        "Sí. Puedes descargar la carta completa en PDF desde el menú principal de nuestra página.",
    },
  ],

  social: {
    facebook: "https://facebook.com/lachayamaya",
    instagram: "https://instagram.com/lachayamaya",
    tiktok: "https://tiktok.com/@lachayamaya",
  },

  catering: {
    enabled: true,
    headline: "Llevamos Yucatán a tu evento",
    subheadline:
      "Catering, bodas y eventos corporativos con toda la fuerza de la cocina yucateca. Desde cenas íntimas de 20 personas hasta bodas de 400 invitados.",
    eventTypes: [
      { name: "Bodas", icon: "heart", description: "Banquete completo con estaciones de cochinita, papadzules, quesadillas de chaya y postres tradicionales.", capacity: "hasta 400 invitados", priceFrom: "$850 por persona" },
      { name: "Eventos corporativos", icon: "users", description: "Coffee break, desayunos ejecutivos, cenas de cierre de año, lanzamientos. Servicio con mantelería y logística.", capacity: "hasta 250 invitados", priceFrom: "$650 por persona" },
      { name: "Cenas privadas", icon: "star", description: "Chef's table privado en nuestra sala de eventos o en tu casa. Menú degustación 7 tiempos.", capacity: "8 a 40 invitados", priceFrom: "$1,450 por persona" },
      { name: "Cumpleaños y aniversarios", icon: "cake", description: "Celebraciones en nuestros salones privados con menú personalizado y sorpresas del chef.", capacity: "hasta 120 invitados", priceFrom: "$550 por persona" },
      { name: "Taquiza a domicilio", icon: "plate", description: "Cochinita, castacán y lechón al horno entregados en tu evento con cocinero y meseros.", capacity: "25 a 300 invitados", priceFrom: "$380 por persona" },
      { name: "Catering cultural", icon: "award", description: "Presentaciones de cocina yucateca auténtica para eventos diplomáticos y culturales.", capacity: "según evento", priceFrom: "Cotización" },
    ],
    benefits: [
      { title: "Menú 100% personalizable", description: "Trabajamos contigo el menú completo: entradas, principales, postres, bebidas, estaciones. Prueba de menú incluida.", icon: "check" },
      { title: "Todo incluido", description: "Cocineros, meseros, mobiliario, mantelería, cristalería, loza y bar. Una sola factura.", icon: "box" },
      { title: "Experiencia comprobada", description: "Más de 120 eventos al año, desde bodas en haciendas hasta cenas privadas con figuras públicas.", icon: "star" },
      { title: "Coordinación logística", description: "Te asignamos un wedding/event planner dedicado. Cronograma, proveedores, permisos y timing.", icon: "clock" },
    ],
    cases: [
      { client: "Mariana y Jorge", event: "Boda en Hacienda Xcanatún", guests: 280, testimonial: "La cochinita fue el hit. Todos pidieron tacos después del vals. Servicio impecable." },
      { client: "Grupo Modelo Yucatán", event: "Cena de cierre de año", guests: 180, testimonial: "Logística perfecta en un salón complicado. El menú degustación sorprendió a todos los ejecutivos." },
      { client: "Familia Sánchez", event: "XV años de Paulina", guests: 220, testimonial: "Dos estaciones, música en vivo y la marquesita de sobremesa. Nuestros invitados siguen hablando." },
      { client: "Embajada Cultural", event: "Presentación gastronómica", guests: 90, testimonial: "Representaron Yucatán con precisión y elegancia. Recibimos felicitaciones del ministro." },
    ],
  },

  reservationBot: {
    enabled: true,
    welcomeMessage: "¡Hola! Soy el asistente de reservas de La Chaya Maya. ¿Para cuántas personas deseas reservar?",
    quickReplies: [
      { id: "reservar-2", label: "Reservar para 2", message: "Hola, quiero reservar mesa para 2 personas." },
      { id: "reservar-4", label: "Reservar para 4", message: "Hola, quiero reservar mesa para 4 personas." },
      { id: "reservar-grupo", label: "Grupo (+8)", message: "Hola, quiero reservar para un grupo de más de 8 personas." },
      { id: "catering", label: "Cotizar catering", message: "Hola, me interesa cotizar catering para un evento. Detalles:" },
      { id: "menu-info", label: "Ver menú completo", message: "Hola, ¿me pueden enviar el menú completo en PDF?" },
      { id: "horarios", label: "Horarios y ubicación", message: "Hola, ¿cuáles son sus horarios y cómo llego al restaurante?" },
    ],
  },
};
