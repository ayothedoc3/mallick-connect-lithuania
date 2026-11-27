import { defineCopy } from "@/lib/i18n";
import type { ServiceSlug } from "@/lib/site";

/** Copy shared across the site: navigation, footer, buttons and service names. */
export const COMMON = defineCopy({
  en: {
    nav: {
      home: "Home",
      services: "Services",
      accommodation: "Accommodation",
      halls: "Hall Rentals",
      importExport: "Import & Export",
      marketplace: "Marketplace",
      guides: "Guides",
      contact: "Contact",
      localPros: "Local pros",
    },
    header: {
      myListings: "My listings",
      sell: "Sell",
      sellAnItem: "Sell an item",
      signIn: "Sign in",
      signInOrCreate: "Sign in / Create account",
      signOut: "Sign out",
      menu: "Menu",
      language: "Language",
    },
    footer: {
      tagline:
        "Trusted support for accommodation, hall rentals, currency exchange, buying & selling, and import/export across Lithuania.",
      servicesHeading: "Services",
      contactHeading: "Contact",
      rights: "All rights reserved.",
      privacy: "Privacy",
      terms: "Terms",
      cookies: "Cookies",
      cookieSettings: "Cookie settings",
      madeWithCare: "Made with care for our community in Lithuania.",
      links: {
        shortTerm: "Short Term Accommodation",
        longTerm: "Long Term Accommodation",
        currency: "Currency Exchange",
        halls: "Hall Rentals",
        buyingSelling: "Buying & Selling",
        marketplace: "Marketplace",
        importExport: "Import & Export",
        localPros: "Local pros",
        guides: "Guides",
      },
    },
    cookieBanner: {
      label: "Cookie consent",
      text: "We use Google Analytics cookies to understand how visitors use our site. No ads, and you can say no.",
      decline: "No thanks",
      accept: "Accept",
    },
    whatsapp: {
      chat: "Chat on WhatsApp",
      short: "WhatsApp",
    },
    notFound: {
      title: "Page not found",
      text: "The page you're looking for doesn't exist or has been moved.",
      home: "Go home",
    },
    error: {
      title: "This page didn't load",
      text: "Something went wrong. Try refreshing or head back home.",
      retry: "Try again",
      home: "Go home",
    },
    seo: {
      title: "Mallick Assist Service | Trusted support in Lithuania",
      description:
        "Accommodation, hall rentals, currency exchange, buying & selling, and import/export support for migrants, students and diaspora across Lithuania.",
      imageAlt: "Mallick Assist Service: trusted support in Lithuania",
    },
    breadcrumbHome: "Home",
    learnMore: "Learn more",
    loading: "Loading…",
    somethingWentWrong: "Something went wrong.",
    required: "required",
  },
  lt: {
    nav: {
      home: "Pradžia",
      services: "Paslaugos",
      accommodation: "Būstas",
      halls: "Salės",
      importExport: "Gabenimas",
      marketplace: "Prekyvietė",
      guides: "Patarimai",
      contact: "Kontaktai",
      localPros: "Vietos specialistai",
    },
    header: {
      myListings: "Mano skelbimai",
      sell: "Parduoti",
      sellAnItem: "Parduoti daiktą",
      signIn: "Prisijungti",
      signInOrCreate: "Prisijungti / Sukurti paskyrą",
      signOut: "Atsijungti",
      menu: "Meniu",
      language: "Kalba",
    },
    footer: {
      tagline:
        "Patikima pagalba ieškant būsto, nuomojant sales, keičiant valiutą, perkant, parduodant ir gabenant prekes visoje Lietuvoje.",
      servicesHeading: "Paslaugos",
      contactHeading: "Kontaktai",
      rights: "Visos teisės saugomos.",
      privacy: "Privatumas",
      terms: "Taisyklės",
      cookies: "Slapukai",
      cookieSettings: "Slapukų nustatymai",
      madeWithCare: "Sukurta su rūpesčiu mūsų bendruomenei Lietuvoje.",
      links: {
        shortTerm: "Trumpalaikis apgyvendinimas",
        longTerm: "Ilgalaikis apgyvendinimas",
        currency: "Valiutos keitimas",
        halls: "Salių nuoma",
        buyingSelling: "Pirkimas ir pardavimas",
        marketplace: "Prekyvietė",
        importExport: "Importas ir eksportas",
        localPros: "Vietos specialistai",
        guides: "Patarimai",
      },
    },
    cookieBanner: {
      label: "Sutikimas dėl slapukų",
      text: "Naudojame „Google Analytics“ slapukus, kad suprastume, kaip lankytojai naudojasi svetaine. Jokių reklamų, ir galite atsisakyti.",
      decline: "Ne, ačiū",
      accept: "Sutinku",
    },
    whatsapp: {
      chat: "Rašyti per WhatsApp",
      short: "WhatsApp",
    },
    notFound: {
      title: "Puslapis nerastas",
      text: "Puslapio, kurio ieškote, nėra arba jis buvo perkeltas.",
      home: "Į pradžią",
    },
    error: {
      title: "Puslapio nepavyko įkelti",
      text: "Kažkas nepavyko. Pabandykite atnaujinti puslapį arba grįžkite į pradžią.",
      retry: "Bandyti dar kartą",
      home: "Į pradžią",
    },
    seo: {
      title: "Mallick Assist Service | Patikima pagalba Lietuvoje",
      description:
        "Pagalba migrantams, studentams ir diasporai visoje Lietuvoje: apgyvendinimas, salių nuoma, valiutos keitimas, pirkimas ir pardavimas, importas ir eksportas.",
      imageAlt: "Mallick Assist Service: patikima pagalba Lietuvoje",
    },
    breadcrumbHome: "Pradžia",
    learnMore: "Plačiau",
    loading: "Įkeliama…",
    somethingWentWrong: "Kažkas nepavyko.",
    required: "privaloma",
  },
});

/** Service names and one-line descriptions, by slug. The English name is what staff see in requests. */
export const SERVICE_COPY = defineCopy<Record<ServiceSlug, { title: string; short: string }>>({
  en: {
    "short-term-accommodation": {
      title: "Short Term Accommodation",
      short: "Comfortable short stays for visitors, students, and travelers across Lithuania.",
    },
    "long-term-accommodation": {
      title: "Long Term Accommodation",
      short: "Reliable long-term housing for migrants, students and families settling in.",
    },
    "currency-exchange": {
      title: "Currency Exchange Assistance",
      short: "Guidance and trusted contacts for safe currency exchange.",
    },
    "hall-rentals": {
      title: "Hall Rentals",
      short: "Event halls for weddings, birthdays, conferences and community events.",
    },
    "buying-selling": {
      title: "Buying & Selling Items",
      short: "Connecting buyers and sellers in the diaspora community.",
    },
    "import-export": {
      title: "Import & Export",
      short: "Shipping and customs support for goods in and out of Lithuania.",
    },
  },
  lt: {
    "short-term-accommodation": {
      title: "Trumpalaikis apgyvendinimas",
      short: "Patogus trumpalaikis būstas svečiams, studentams ir keliautojams visoje Lietuvoje.",
    },
    "long-term-accommodation": {
      title: "Ilgalaikis apgyvendinimas",
      short:
        "Patikimas ilgalaikis būstas migrantams, studentams ir šeimoms, kurie įsikuria Lietuvoje.",
    },
    "currency-exchange": {
      title: "Pagalba keičiant valiutą",
      short: "Patarimai ir patikimi kontaktai, kad valiutą pakeistumėte saugiai.",
    },
    "hall-rentals": {
      title: "Salių nuoma",
      short: "Renginių salės vestuvėms, gimtadieniams, konferencijoms ir bendruomenės renginiams.",
    },
    "buying-selling": {
      title: "Daiktų pirkimas ir pardavimas",
      short: "Suvedame pirkėjus ir pardavėjus diasporos bendruomenėje.",
    },
    "import-export": {
      title: "Importas ir eksportas",
      short: "Pagalba gabenant prekes į Lietuvą ir iš jos bei tvarkant muitinės formalumus.",
    },
  },
});
