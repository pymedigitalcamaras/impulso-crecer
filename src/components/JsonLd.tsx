import React from "react";
import { DEFAULT_OFFERS, SITE_CONFIG, type GuideItem } from "@/lib/data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://impulso-crecer.vercel.app";

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_CONFIG.name,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/images/hero-contabilidad.jpg`,
    description:
      "Firma de asesoría contable mensual desde $10.000 CLP, planificación tributaria, creación de empresas en Chile, inscripción de marcas ante INAPI y trámites de gobierno e inmigración (SERMIG).",
    telephone: "+56966440037",
    email: SITE_CONFIG.email,
    priceRange: "$10.000 - $189.000 CLP",
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "CL",
      addressRegion: "Región Metropolitana",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:30",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios de Impulso Crecer en Chile",
      itemListElement: DEFAULT_OFFERS.map((offer) => ({
        "@type": "Offer",
        name: offer.titulo,
        description: offer.descripcion,
        priceCurrency: "CLP",
        url: `${SITE_URL}/ofertas`,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FaqJsonLd({ guides }: { guides: GuideItem[] }) {
  if (!guides.length) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guides.map((g) => ({
      "@type": "Question",
      name: g.pregunta,
      acceptedAnswer: {
        "@type": "Answer",
        text: g.respuesta,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({ label, path }: { label: string; path: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Inicio",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: `${SITE_URL}${path}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
