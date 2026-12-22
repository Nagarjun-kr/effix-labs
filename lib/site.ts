// Site-wide configuration used for canonical URLs, sitemap and structured data.
export const SITE_URL = "https://effixlabs.in";
export const ORG_ID = `${SITE_URL}/#organization`;


export const SERVICE_SLUGS = [
  "google-business-profile",
  "reddit-marketing",
  "seo-aeo-services",
  "content-writing",
  "website-design-development",
] as const;

// Business details for the Organization / ProfessionalService schema.
// Fields left empty are omitted from the JSON-LD rather than published as placeholders.
export const ORG = {
  name: "Effix Labs",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`, // 512x512 raster rendered from app/icon.svg (Google needs a raster logo)
  email: "hello@effixlabs.in",
  telephone: "", // TODO: add a public business phone number in international format, e.g. "+91-80-XXXX-XXXX"
  address: {
    streetAddress: "", // TODO: add street address if you want it public
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "", // TODO: add PIN code
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/company/effix-labs/",
    "https://www.facebook.com/profile.php?id=61596665678362",
    "https://www.instagram.com/effixlabs/",
    "https://www.youtube.com/channel/UC5LO8LT7fJ-__CEfCIMAIHw",
  ],
};

type Json = Record<string, unknown>;

const clean = (o: Json): Json =>
  Object.fromEntries(
    Object.entries(o).filter(([, v]) => !(v === "" || v == null || (Array.isArray(v) && v.length === 0)))
  );

export function organizationLd(): Json {
  return clean({
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: ORG.name,
    url: ORG.url,
    logo: ORG.logo,
    image: ORG.logo,
    email: ORG.email,
    founder: {
      "@type": "Person",
      name: "Nagarjun",
      url: `${SITE_URL}/about`,
      sameAs: "https://www.linkedin.com/in/nagarjuna-k-r-977ba1329/",
    },
    telephone: ORG.telephone,
    address: clean({ "@type": "PostalAddress", ...ORG.address }),
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "Bengaluru", alternateName: "Bangalore" },
    ],
    sameAs: ORG.sameAs,
  });
}

export function websiteLd(): Json {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: ORG.name,
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageLd(opts: {
  url: string;
  name: string;
  description: string;
  mainEntityId?: string;
}): Json {
  return clean({
    "@type": "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": ORG_ID },
    mainEntity: opts.mainEntityId ? { "@id": opts.mainEntityId } : undefined,
  });
}

/** Serialise JSON-LD safely for an inline <script> tag. */
export function ldString(data: Json | Json[]): string {
  const body = Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data };
  return JSON.stringify(body).replace(/</g, "\\u003c");
}
