import type { Metadata } from "next";

import AppIcon from "@/lib/discover/app-icon";
import { ORG_ID, SITE_URL, ldString, webPageLd } from "@/lib/site";
import { SiteFooter, SiteNav } from "../about/chrome";
import "../about/about.css";

const TITLE = "Digital Marketing Services and Pricing | Effix Labs";
const DESC =
  "Explore Effix Labs services: Google Business Profile optimisation, Reddit marketing, SEO & AEO, content writing, and website design & development. Plans from ₹7,999/month.";
const URL = `${SITE_URL}/services`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: `${SITE_URL}/images/og-home.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [`${SITE_URL}/images/og-home.jpg`],
  },
};

const SERVICES = [
  {
    href: "/services/google-business-profile",
    title: "Google Business Profile Optimisation",
    price: "From ₹7,999 / month",
    text: "Help nearby customers find you on Google Search and Maps and feel sure about choosing you.",
    icon: "Google" as const,
  },
  {
    href: "/services/reddit-marketing",
    title: "Reddit marketing services in India",
    price: "From ₹14,999 / month (India) · $399 / month (US)",
    text: "Take part in the conversations where people ask for advice, from disclosed accounts you own.",
    icon: "Reddit" as const,
  },
  {
    href: "/services/seo-aeo-services",
    title: "SEO & AEO Services",
    price: "SEO from ₹14,999/mo ($499 US) · With AEO from ₹19,999/mo ($699 US)",
    text: "Rank higher on Google and get cited when people ask AI tools like ChatGPT and Perplexity.",
    icon: "seo" as const,
  },
  {
    href: "/services/content-writing",
    title: "Content Writing",
    price: "₹7,999 / month for 4 blogs (Starter)",
    text: "SEO blogs and pages planned, edited and fact-checked by our team, with AI used only as a drafting helper.",
    icon: "pen" as const,
  },
  {
    href: "/services/website-design-development",
    title: "Website Design & Development",
    price: "From ₹14,999 one-time (India) · $399 (US)",
    text: "A modern, responsive, SEO-ready website built to perform on Google and in AI search.",
    icon: "web" as const,
  },
];

const LD = ldString({
  "@context": "https://schema.org",
  "@graph": [
    webPageLd({ url: URL, name: TITLE, description: DESC }),
    {
      "@type": "CollectionPage",
      "@id": `${URL}#collection`,
      url: URL,
      name: TITLE,
      description: DESC,
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: URL },
      ],
    },
  ],
});

export default function ServicesPage() {
  return (
    <div className="ab">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: LD }} />
      <SiteNav />

      <main id="main">
        <header className="ab-hero">
          <div className="ab-wrap">
            <div className="ab-hero-in">
              <span className="ab-label">Services</span>
              <h1>
                Our Services and <em>Pricing</em>
              </h1>
              <p className="ab-lede">
                Led directly by founder Nagarjun alongside vetted specialist writers and editors, every service starts with evidence of where your brand shows up today.
              </p>
              <div className="ab-hero-acts">
                <a href="/contact" className="ab-btn ab-btn-dark">
                  Talk to us <span aria-hidden="true">→</span>
                </a>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/#audit" className="ab-btn ab-btn-ghost">
                  Run a free visibility audit
                </a>
              </div>
            </div>
          </div>
        </header>

        <section className="ab-svc-sec">
          <div className="ab-wrap">
            <div className="ab-svc-grid">
              {SERVICES.map((s) => (
                <a key={s.href} href={s.href} className="ab-svc">
                  <span className="ab-svc-ic">
                    <AppIcon name={s.icon} size={24} />
                  </span>
                  <h2>{s.title}</h2>
                  <p style={{ fontWeight: 600, marginBottom: "6px" }}>{s.price}</p>
                  <p>{s.text}</p>
                  <span className="ab-svc-go">Explore service →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
