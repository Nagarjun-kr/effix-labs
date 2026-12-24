// Website Design & Development — service page (shares the GBP/Reddit design system).
import type { Metadata } from "next";
import LegacyScripts from "@/components/LegacyScripts";
import ServiceFaq, { faqPageLd, type FaqItem } from "@/components/ServiceFaq";
import ServicePricing from "@/components/ServicePricing";
import { ORG_ID, ldString, webPageLd } from "@/lib/site";
import { SiteFooter, SiteNav } from "@/app/about/chrome";
import "@/app/about/about.css";
import "../google-business-profile/page.css";
import "../google-business-profile/gx.css";
import "../reddit-marketing/rm.css";
import "./wd.css";

export const metadata: Metadata = {
  "title": "Website Design & Development for US & Indian Businesses | Effix Labs",
  "description": "Fast, mobile-friendly, SEO-ready websites for US and Indian businesses. Our own site scores 96 on mobile in Google PageSpeed. From $399 or ₹14,999.",
  "alternates": {
    "canonical": "https://effixlabs.in/services/website-design-development"
  },
  "openGraph": {
    "title": "Website Design & Development for US & Indian Businesses | Effix Labs",
    "description": "Fast, mobile-friendly, SEO-ready websites for US and Indian businesses. Our own site scores 96 on mobile in Google PageSpeed. From $399 or ₹14,999.",
    "url": "https://effixlabs.in/services/website-design-development",
    "type": "website",
    "images": [
      "https://effixlabs.in/images/services/service-05-web-dev.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Website Design & Development for US & Indian Businesses | Effix Labs",
    "description": "Fast, mobile-friendly, SEO-ready websites for US and Indian businesses. Our own site scores 96 on mobile in Google PageSpeed. From $399 or ₹14,999.",
    "images": [
      "https://effixlabs.in/images/services/service-05-web-dev.jpg"
    ]
  }
};

const SCRIPTS = [
  "/js/form-guard.js",
  "/js/legacy-shim.js",
  "/js/google-business-profile/01.js",
  "/scripts/lenis.min.js",
  "/js/google-business-profile/02.js",
  "/js/google-business-profile/03.js",
  "/js/website-design-development/page.js"
];

const FAQS: FaqItem[] = [
  {
    "q": "What do website design and development services include?",
    "a": [
      "Website design and development services cover planning, UI/UX design, coding, CMS setup, mobile optimisation, on-page SEO, testing and launch. At Effix Labs this also includes forms and integrations, training for your team and optional maintenance after launch."
    ]
  },
  {
    "q": "How much does a website cost?",
    "a": [
      "A landing page is $399 for US businesses or ₹14,999 for Indian businesses. A 5 to 10 page business website starts at $999 or ₹39,999. Online stores and custom builds are quoted after scoping."
    ]
  },
  {
    "q": "Do you build websites for US businesses?",
    "a": [
      "Yes. We work remotely with US businesses. Email us at ",
      { "text": "hello@effixlabs.in", "href": "mailto:hello@effixlabs.in" },
      ", and you can book a Google Meet call with our founder whenever you need one. US clients pay by PayPal."
    ]
  },
  {
    "q": "Why are you cheaper than US web agencies?",
    "a": [
      "We're based in India, so our costs are lower. The standards are the same: fast, mobile-friendly, SEO-ready sites, tested before launch."
    ]
  },
  {
    "q": "Do you use AI to build websites?",
    "a": [
      "Yes, as a helper for wireframes, code drafts and testing. Our team makes every design decision, reviews every page and tests it on real devices before launch."
    ]
  },
  {
    "q": "How many revisions are included?",
    "a": [
      "Two rounds of revisions on landing pages and business websites. Custom builds include revisions as agreed in the quote."
    ]
  },
  {
    "q": "Can you show examples of your work?",
    "a": [
      "Our own website, effixlabs.in, is built the same way we build client sites. It scores 96 on mobile and 97 on desktop for performance in Google PageSpeed Insights."
    ]
  },
  {
    "q": "How long does it take to build a website?",
    "a": [
      "A landing page usually takes one to two weeks, a business website three to six weeks, and an e-commerce store six to ten weeks. Ready content and quick feedback keep projects on schedule."
    ]
  },
  {
    "q": "Will my website be mobile-friendly and SEO-friendly?",
    "a": [
      "Yes. Every site is designed mobile-first and built with clean headings, metadata, structured data, fast loading and correct indexing settings, so it is ready to rank from launch."
    ]
  },
  {
    "q": "Can you redesign my existing website without losing rankings?",
    "a": [
      "Yes. We map every old URL to its new page with 301 redirects, keep the content that already ranks and check Search Console after launch."
    ]
  },
  {
    "q": "Which platform should I choose: WordPress, Shopify or custom?",
    "a": [
      "WordPress suits content-rich business sites, Shopify suits online stores, and a custom Next.js build suits sites that need top speed or unique features. We recommend one after understanding your goals."
    ]
  },
  {
    "q": "Do I own my website after it is built?",
    "a": [
      "Yes. Once the project is paid for, the domain, design, code, content and admin access belong to you."
    ]
  }
];

const SERVICE_LD = {
  "@type": "Service",
  "@id": "https://effixlabs.in/services/website-design-development#service",
  "name": "Website Design & Development Services",
  "alternateName": [
    "Website design and development",
    "Web design and development services",
    "Website design company in Bangalore"
  ],
  "serviceType": "Website design and web development",
  "provider": {
    "@id": ORG_ID
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "India"
    },
    {
      "@type": "Country",
      "name": "United States"
    }
  ],
  "description": "Website design and development services for businesses in the United States and India: landing pages, business websites, online stores and custom builds on WordPress, Shopify, WooCommerce and Next.js.",
  "url": "https://effixlabs.in/services/website-design-development",
  "offers": [
    {
      "@type": "Offer",
      "name": "Landing Page (US)",
      "priceCurrency": "USD",
      "price": "399",
      "url": "https://effixlabs.in/services/website-design-development#pricing"
    },
    {
      "@type": "Offer",
      "name": "Landing Page (India)",
      "priceCurrency": "INR",
      "price": "14999",
      "url": "https://effixlabs.in/services/website-design-development#pricing"
    },
    {
      "@type": "Offer",
      "name": "Business Website (US)",
      "priceCurrency": "USD",
      "price": "999",
      "url": "https://effixlabs.in/services/website-design-development#pricing"
    },
    {
      "@type": "Offer",
      "name": "Business Website (India)",
      "priceCurrency": "INR",
      "price": "39999",
      "url": "https://effixlabs.in/services/website-design-development#pricing"
    }
  ]
};

const BREADCRUMB_LD = {
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://effixlabs.in/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://effixlabs.in/#services"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Website Design & Development",
      "item": "https://effixlabs.in/services/website-design-development"
    }
  ]
};

const WEBPAGE_LD = webPageLd({
  url: SERVICE_LD.url,
  name: metadata.title as string,
  description: metadata.description as string,
  mainEntityId: SERVICE_LD["@id"],
});

const JSON_LD = ldString([WEBPAGE_LD, SERVICE_LD, faqPageLd(FAQS), BREADCRUMB_LD]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <SiteNav />
      <main id="main" className="gx-page rm-page wd-page">
        {/* ================= HERO ================= */}
        <section className="gx-hero wd-hero" id="hero">
          <div className="gx-wrap gx-hero-inner">
            <h1 className="gx-hero-title">
              {"Website Design "}<em>{"& Development"}</em>
            </h1>
            <p className="gx-hero-sub">{"Fast, mobile-first websites that look sharp, rank well and turn visitors into enquiries."}</p>
            <p className="gx-hero-lede">
              {"We design and build fast, mobile-friendly, SEO-ready websites for businesses in the United States and India: landing pages, business websites, online stores and custom builds. Our founder, Nagarjun, leads every project with a small team of designers and developers. We use AI tools to move faster, and every page is reviewed, tested and launched by our team."}
            </p>
            <div className="gx-hero-ctas">
              <a href="#contact" className="gx-btn gx-btn-dark">{"Talk to us"}<span aria-hidden="true">{" →"}</span></a>
              <a href="#services" className="gx-btn gx-btn-ghost">{"See what we build"}</a>
            </div>
            <p className="gx-hero-trust">{"Landing pages from $399 (US) or ₹14,999 (India)."}</p>
          </div>

          {/* Hero banner — midnight blueprint scene: copy on top, exploded 3D layers below */}
          <div className="gx-wrap-wide">
            <div className="wd-banner" id="wdBanner">
              <div className="wd-b-copy">
                <span className="wd-b-kicker">{"Design + Development"}</span>
                <p className="wd-b-title"><span className="wd-b-light">{"Designed to impress."}</span><br /><strong>{"BUILT TO PERFORM."}</strong></p>
                <p className="wd-b-sub"><b>{"From wireframe to live site."}</b>{" Every layer planned, designed and coded for speed, search and sales."}</p>
              </div>
              <div className="wd-scene" aria-hidden="true">
                <div className="wd-code">
                  <span className="wd-code-bar"><i></i><i></i><i></i></span>
                  <code><b className="k"><bdi data-t={"<Hero"}></bdi></b>{" "}<b className="a"><bdi data-t={"title"}></bdi></b><bdi data-t={"="}></bdi><b className="s"><bdi data-t={"\"Grow online\""}></bdi></b><b className="k"><bdi data-t={" />"}></bdi></b></code>
                  <code><b className="k"><bdi data-t={"<Services"}></bdi></b>{" "}<b className="a"><bdi data-t={"items"}></bdi></b><bdi data-t={"={"}></bdi><b className="s"><bdi data-t={"6"}></bdi></b><bdi data-t={"}"}></bdi><b className="k"><bdi data-t={" />"}></bdi></b></code>
                  <code><b className="k"><bdi data-t={"<EnquiryForm"}></bdi></b><b className="k"><bdi data-t={" />"}></bdi></b></code>
                </div>
                <div className="wd-stack">
                  <div className="wd-layer l1"><span className="wd-tag"><bdi data-t={"Wireframe"}></bdi></span><i className="w1"></i><i className="w2"></i><i className="w3"></i><i className="w4"></i></div>
                  <div className="wd-layer l2"><span className="wd-tag"><bdi data-t={"Design"}></bdi></span><i className="d1"></i><i className="d2"></i><i className="d3"></i><i className="d4"></i></div>
                  <div className="wd-layer l3"><span className="wd-tag"><bdi data-t={"Live site"}></bdi></span><span className="wd-l3-bar"><i></i><i></i><i></i></span><i className="s1"></i><i className="s2"></i><i className="s3"></i><i className="s4"></i><i className="s5"></i></div>
                </div>
                <div className="wd-phone"><span className="wd-ph-notch"></span><i className="p1"></i><i className="p2"></i><i className="p3"></i><i className="p4"></i></div>
                <div className="wd-vitals"><b><bdi data-t={"Core Web Vitals"}></bdi></b><span><i></i><i></i><i></i><bdi data-t={"Good"}></bdi></span></div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROOF ================= */}
        <section className="gx-section gx-tint" id="proof">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label wd-label">{"Proof"}</span>
              <h2 className="gx-h2">{"Our own website is "}<em>{"the proof"}</em></h2>
              <p className="gx-lead">{"We build every client site the same way we built effixlabs.in. Here's how it scores on Google PageSpeed Insights:"}</p>
            </div>
            <div className="gx-table-wrap" role="region" aria-label="Google PageSpeed Insights scores for effixlabs.in" tabIndex={0}>
              <table className="gx-table">
                <thead>
                  <tr>
                    <th scope="col">{"Test"}</th>
                    <th scope="col">{"Mobile"}</th>
                    <th scope="col">{"Desktop"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Performance"}</td>
                    <td data-label="Mobile">{"96"}</td>
                    <td data-label="Desktop">{"97"}</td>
                  </tr>
                  <tr>
                    <td>{"Accessibility"}</td>
                    <td data-label="Mobile">{"97"}</td>
                    <td data-label="Desktop">{"97"}</td>
                  </tr>
                  <tr>
                    <td>{"Best Practices"}</td>
                    <td data-label="Mobile">{"96"}</td>
                    <td data-label="Desktop">{"96"}</td>
                  </tr>
                  <tr>
                    <td>{"SEO"}</td>
                    <td data-label="Mobile">{"100"}</td>
                    <td data-label="Desktop">{"100"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="gx-source">{"Our homepage also ranks on Google's first page, with an average position of 4.6 (Google Search Console, last 3 months to December 2026)."}</p>
            <p className="gx-source">{"PageSpeed scores are lab tests on our own site, tested December 2026. Scores vary between tests and depend on each site's content, images, third-party tools and hosting."}</p>
            <div className="gx-pricing-grid" style={{ maxWidth: "100%" }}>
              <div className="gx-table-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/pagespeed-mobile-effixlabs.webp"
                  alt="Google PageSpeed Insights mobile test of effixlabs.in: Performance 96, Accessibility 97, Best Practices 96, SEO 100"
                  width={2000}
                  height={1072}
                  loading="lazy"
                  decoding="async"
                  style={{ display: "block", width: "100%", height: "auto" }}
                />
              </div>
              <div className="gx-table-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/pagespeed-desktop-effixlabs.webp"
                  alt="Google PageSpeed Insights desktop test of effixlabs.in: Performance 97, Accessibility 97, Best Practices 96, SEO 100"
                  width={2000}
                  height={1046}
                  loading="lazy"
                  decoding="async"
                  style={{ display: "block", width: "100%", height: "auto" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ================= AGENCIES VS US ================= */}
        <section className="gx-section" id="why-effix">
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <h2 className="gx-h2">{"What usually goes wrong with website projects, "}<em>{"and how we work instead"}</em></h2>
            </div>
            <ul className="gx-industries">
              <li>
                <h3><b>{"A slow template site that never ranks"}</b></h3>
                <span>{"We build for speed and SEO from day one, and test every page in Google PageSpeed Insights before launch."}</span>
              </li>
              <li>
                <h3><b>{"You don't own your website"}</b></h3>
                <span>{"Once paid for, the domain, design, code, content and logins are yours."}</span>
              </li>
              <li>
                <h3><b>{"The developer disappears after launch"}</b></h3>
                <span>{"You get training, a handover, and an email address that answers within one business day."}</span>
              </li>
              <li>
                <h3><b>{"A redesign wipes out your rankings"}</b></h3>
                <span>{"We map old URLs to new ones with 301 redirects and check Google Search Console after launch."}</span>
              </li>
              <li>
                <h3><b>{"Hidden costs"}</b></h3>
                <span>{"Every quote is fixed upfront after scoping. Domain and hosting are billed by the provider, in your name."}</span>
              </li>
            </ul>
          </div>
        </section>

        {/* ================= WHAT IT IS — website anatomy ================= */}
        <section className="gx-section" id="what">
          <div className="gx-wrap wd-anatomy">
            <div className="wd-anat-copy">
              <span className="gx-label wd-label">{"What it includes"}</span>
              <h2 className="gx-h2">{"What is website design "}<em>{"& development?"}</em></h2>
              <p className="gx-p">{"Website design decides how your site looks and feels: layout, colours, typography and the path a visitor takes. Website development turns that design into a working site: clean code, a CMS you can edit, integrations and hosting. Done together, by one team, nothing gets lost between the two."}</p>
              <ol className="wd-anat-list">
                <li><span>{"1"}</span><div><b>{"A clear first screen"}</b>{" that says what you do and who it’s for."}</div></li>
                <li><span>{"2"}</span><div><b>{"Simple navigation"}</b>{" so visitors find services, prices and proof fast."}</div></li>
                <li><span>{"3"}</span><div><b>{"Mobile-first layouts"}</b>{", because Google uses the "}<a className="rm-ext" href="https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing" target="_blank" rel="noopener noreferrer">{"mobile version"}</a>{" of your site for indexing."}</div></li>
                <li><span>{"4"}</span><div><b>{"Fast, SEO-ready code"}</b>{" with proper headings, metadata and structured data."}</div></li>
                <li><span>{"5"}</span><div><b>{"An easy way to enquire"}</b>{": forms, WhatsApp and calls placed where people decide."}</div></li>
              </ol>
            </div>
            <div className="wd-browser" aria-hidden="true">
              <div className="wd-br-bar"><i></i><i></i><i></i><span><bdi data-t={"yourbusiness.in"}></bdi></span></div>
              <div className="wd-br-body">
                <div className="wd-br-nav"><b></b><i></i><i></i><i></i><em></em></div>
                <div className="wd-br-hero"><b></b><i></i><i></i><em></em></div>
                <div className="wd-br-cards"><i></i><i></i><i></i></div>
                <span className="wd-pin n1"><bdi data-t={"1"}></bdi></span><span className="wd-pin n2"><bdi data-t={"2"}></bdi></span><span className="wd-pin n3"><bdi data-t={"3"}></bdi></span><span className="wd-pin n4"><bdi data-t={"4"}></bdi></span><span className="wd-pin n5"><bdi data-t={"5"}></bdi></span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SERVICES — editorial index ================= */}
        <section className="gx-section gx-tint" id="services">
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <span className="gx-label wd-label">{"Our services"}</span>
              <h2 className="gx-h2">{"Website design and development "}<em>{"services we offer"}</em></h2>
            </div>
            <ul className="wd-index">
              <li><span className="wd-ix-n" aria-hidden="true">{"01"}</span><h3>{"Custom website design"}</h3><p>{"Original UI/UX design built around your brand and customers, never a recycled template. Wireframes first, then pixel-perfect designs you approve."}</p></li>
              <li><span className="wd-ix-n" aria-hidden="true">{"02"}</span><h3>{"Website development"}</h3><p>{"Responsive, accessible code on WordPress, Webflow, Shopify or Next.js, with a CMS your team can update without a developer."}</p></li>
              <li><span className="wd-ix-n" aria-hidden="true">{"03"}</span><h3>{"E-commerce website development"}</h3><p>{"Online stores with product pages, payment gateways like Razorpay, shipping, GST-ready invoices and inventory."}</p></li>
              <li><span className="wd-ix-n" aria-hidden="true">{"04"}</span><h3>{"Landing page design"}</h3><p>{"Focused pages for ads and campaigns, designed to turn clicks into leads."}</p></li>
              <li><span className="wd-ix-n" aria-hidden="true">{"05"}</span><h3>{"Website redesign"}</h3><p>{"A modern rebuild of an outdated site, with redirects that protect your rankings. See Google’s "}<a className="rm-ext" href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener noreferrer">{"site move guidance"}</a>{"."}</p></li>
              <li><span className="wd-ix-n" aria-hidden="true">{"06"}</span><h3>{"Maintenance & support"}</h3><p>{"Updates, backups, security monitoring, speed fixes and content changes after launch."}</p></li>
            </ul>
          </div>
        </section>

        {/* ================= TABLE — website types ================= */}
        <section className="gx-section" id="types">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label wd-label">{"Choose the right build"}</span>
              <h2 className="gx-h2">{"Which website does "}<em>{"your business need?"}</em></h2>
            </div>
            <div className="wd-table-wrap">
              <table className="wd-table">
                <thead><tr><th>{"Website type"}</th><th>{"Best for"}</th><th>{"Typical size"}</th><th>{"Typical timeline"}</th></tr></thead>
                <tbody>
                  <tr><td><b>{"Landing page"}</b></td><td>{"Ad campaigns, launches, single offers"}</td><td>{"1 page"}</td><td>{"1–2 weeks"}</td></tr>
                  <tr><td><b>{"Business website"}</b></td><td>{"Service businesses, clinics, consultants"}</td><td>{"5–15 pages"}</td><td>{"3–6 weeks"}</td></tr>
                  <tr><td><b>{"Corporate website"}</b></td><td>{"Larger companies, multiple teams or locations"}</td><td>{"15–50+ pages"}</td><td>{"6–10 weeks"}</td></tr>
                  <tr><td><b>{"E-commerce store"}</b></td><td>{"D2C brands and retailers selling online"}</td><td>{"Catalogue + checkout"}</td><td>{"6–10 weeks"}</td></tr>
                  <tr><td><b>{"Web app or portal"}</b></td><td>{"Bookings, dashboards, customer logins"}</td><td>{"Custom features"}</td><td>{"10+ weeks"}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="wd-table-note">{"Timelines are typical for Effix Labs projects and depend on scope, content readiness and feedback rounds."}</p>
          </div>
        </section>

        {/* ================= STANDARDS — Core Web Vitals ================= */}
        <section className="gx-section wd-dark" id="standards">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label wd-label-dark">{"Built to standard"}</span>
              <h2 className="gx-h2">{"Fast, accessible and "}<em>{"ready for Google"}</em></h2>
              <p className="gx-lead wd-lead-dark">{"Every site we build targets the “good” thresholds in Google’s "}<a className="rm-ext" href="https://developers.google.com/search/docs/appearance/core-web-vitals" target="_blank" rel="noopener noreferrer">{"Core Web Vitals"}</a>{", part of its "}<a className="rm-ext" href="https://developers.google.com/search/docs/appearance/page-experience" target="_blank" rel="noopener noreferrer">{"page experience"}</a>{" guidance."}</p>
            </div>
            <div className="wd-vitals-grid">
              <div className="wd-vt"><span className="wd-gauge g1"></span><b>{"LCP ≤ 2.5 s"}</b><small>{"Largest Contentful Paint: main content loads quickly."}</small></div>
              <div className="wd-vt"><span className="wd-gauge g2"></span><b>{"INP ≤ 200 ms"}</b><small>{"Interaction to Next Paint: taps and clicks respond fast."}</small></div>
              <div className="wd-vt"><span className="wd-gauge g3"></span><b>{"CLS ≤ 0.1"}</b><small>{"Cumulative Layout Shift: nothing jumps while loading."}</small></div>
            </div>
            <ul className="wd-std">
              <li><b>{"Mobile-first"}</b><span>{"Designed for phones, then scaled up."}</span></li>
              <li><b>{"Accessible"}</b><span>{"Built with "}<a className="rm-ext" href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer">{"WCAG"}</a>{" guidelines in mind."}</span></li>
              <li><b>{"Secure"}</b><span>{"HTTPS, updates and backups as standard."}</span></li>
              <li><b>{"Measurable"}</b><span>{"Tested in "}<a className="rm-ext" href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer">{"PageSpeed Insights"}</a>{" before launch."}</span></li>
            </ul>
          </div>
        </section>

        {/* ================= PROCESS — interactive build studio ================= */}
        <section className="gx-section" id="process">
          <div className="gx-wrap">
            <div className="wd-flow-head">
              <div>
                <span className="gx-label wd-label">{"Our process"}</span>
                <h2 className="gx-h2">{"How we design and "}<em>{"develop your website"}</em></h2>
              </div>
              <p className="gx-p">{"Six clear stages, one team. You see progress at every step and approve before we move on."}</p>
            </div>
            <div className="wd-flow" id="wdFlow">
              <ol className="wd-flow-list">
                <li className="is-on" tabIndex={0}><span className="wd-fl-n" aria-hidden="true">{"01"}</span><div><h3>{"Discover"}</h3><p>{"Goals, audience, competitors and the pages you need."}</p></div><span className="wd-fl-bar" aria-hidden="true"></span></li>
                <li tabIndex={0}><span className="wd-fl-n" aria-hidden="true">{"02"}</span><div><h3>{"Plan & wireframe"}</h3><p>{"Sitemap, page structure and SEO keywords for each page."}</p></div><span className="wd-fl-bar" aria-hidden="true"></span></li>
                <li tabIndex={0}><span className="wd-fl-n" aria-hidden="true">{"03"}</span><div><h3>{"Design"}</h3><p>{"Visual designs for desktop and mobile, refined with you."}</p></div><span className="wd-fl-bar" aria-hidden="true"></span></li>
                <li tabIndex={0}><span className="wd-fl-n" aria-hidden="true">{"04"}</span><div><h3>{"Develop"}</h3><p>{"Clean code, CMS setup, forms and integrations."}</p></div><span className="wd-fl-bar" aria-hidden="true"></span></li>
                <li tabIndex={0}><span className="wd-fl-n" aria-hidden="true">{"05"}</span><div><h3>{"Test & launch"}</h3><p>{"Speed, devices, browsers, SEO and security checked before go-live."}</p></div><span className="wd-fl-bar" aria-hidden="true"></span></li>
                <li tabIndex={0}><span className="wd-fl-n" aria-hidden="true">{"06"}</span><div><h3>{"Support & grow"}</h3><p>{"Training, maintenance and improvements based on real data."}</p></div><span className="wd-fl-bar" aria-hidden="true"></span></li>
              </ol>
              <div className="wd-stage" aria-hidden="true">
                <div className="wd-stage-bar"><i></i><i></i><i></i><span className="wd-stage-url"><bdi data-t={"effixlabs / your-website"}></bdi></span><span className="wd-stage-step" id="wdStageStep"><bdi data-t={"01 / 06"}></bdi></span></div>
                <div className="wd-stage-body">
                  <div className="wd-sc sc1 is-on">
                    <div className="wd-note n-a"><b><bdi data-t={"Goals"}></bdi></b><i></i><i></i></div>
                    <div className="wd-note n-b"><b><bdi data-t={"Audience"}></bdi></b><i></i><i></i></div>
                    <div className="wd-note n-c"><b><bdi data-t={"Competitors"}></bdi></b><i></i><i></i></div>
                    <div className="wd-target"><span></span><span></span><span></span></div>
                  </div>
                  <div className="wd-sc sc2">
                    <div className="wd-map">
                      <span className="wd-node root"><bdi data-t={"Home"}></bdi></span>
                      <div className="wd-map-row"><span className="wd-node"><bdi data-t={"About"}></bdi></span><span className="wd-node"><bdi data-t={"Services"}></bdi></span><span className="wd-node"><bdi data-t={"Blog"}></bdi></span><span className="wd-node"><bdi data-t={"Contact"}></bdi></span></div>
                    </div>
                  </div>
                  <div className="wd-sc sc3">
                    <div className="wd-swatches"><i></i><i></i><i></i><i></i><i></i></div>
                    <div className="wd-type"><b><bdi data-t={"Aa"}></bdi></b><span><i></i><i></i><i></i></span></div>
                    <div className="wd-dcard"><i></i><b></b><em></em></div>
                  </div>
                  <div className="wd-sc sc4">
                    <div className="wd-editor">
                      <code><b className="k"><bdi data-t={"export default"}></bdi></b><bdi data-t={" function Home() {"}></bdi></code>
                      <code className="in1"><b className="k"><bdi data-t={"return"}></bdi></b><bdi data-t={" ("}></bdi></code>
                      <code className="in2"><b className="t"><bdi data-t={"<Hero />"}></bdi></b></code>
                      <code className="in2"><b className="t"><bdi data-t={"<Services />"}></bdi></b></code>
                      <code className="in2"><b className="t"><bdi data-t={"<EnquiryForm />"}></bdi></b></code>
                      <code className="in1"><bdi data-t={");"}></bdi></code>
                      <code><bdi data-t={"}"}></bdi></code>
                    </div>
                    <span className="wd-build"><bdi data-t={"✓ Build passed"}></bdi></span>
                  </div>
                  <div className="wd-sc sc5">
                    <ul className="wd-checks"><li><bdi data-t={"Page speed"}></bdi></li><li><bdi data-t={"Mobile & tablet"}></bdi></li><li><bdi data-t={"All browsers"}></bdi></li><li><bdi data-t={"SEO & metadata"}></bdi></li><li><bdi data-t={"Security & HTTPS"}></bdi></li></ul>
                    <span className="wd-live"><i></i><bdi data-t={"Live"}></bdi></span>
                  </div>
                  <div className="wd-sc sc6">
                    <div className="wd-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                    <span className="wd-toast t1"><bdi data-t={"✓ Content updated"}></bdi></span>
                    <span className="wd-toast t2"><bdi data-t={"✓ Backup complete"}></bdi></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= HOW WE USE AI ================= */}
        <section className="gx-section" id="how-we-use-ai" style={{ paddingTop: 0 }}>
          <div className="gx-wrap gx-split">
            <div>
              <span className="gx-label wd-label">{"AI & quality"}</span>
              <h2 className="gx-h2">{"How we use AI, "}<em>{"honestly"}</em></h2>
            </div>
            <div className="gx-split-body">
              <p className="gx-statement">{"We use AI tools to speed up wireframes, first drafts of code and testing. Every design decision is ours, and every page is reviewed, tested on real devices and approved by you before launch. You never get raw AI output."}</p>
            </div>
          </div>
        </section>

        {/* ================= PLATFORMS — illustrated bento ================= */}
        <section className="gx-section gx-tint" id="platforms">
          <div className="gx-wrap">
            <div className="wd-flow-head">
              <div>
                <span className="gx-label wd-label">{"Platforms"}</span>
                <h2 className="gx-h2">{"The right platform "}<em>{"for your goals"}</em></h2>
              </div>
              <p className="gx-p">{"We recommend technology based on what you need to do, not what we prefer to sell."}</p>
            </div>
            <div className="wd-bento">
              <article className="wd-pf pf-wp">
                <div className="wd-pf-art" aria-hidden="true">
                  <div className="wp-ed"><div className="wp-side"><i></i><i></i><i></i><i></i></div><div className="wp-page"><i className="h"></i><i></i><i></i><i className="img"></i><span className="wp-add"><bdi data-t={"+"}></bdi></span></div></div>
                </div>
                <div className="wd-pf-txt"><span className="wd-pf-tag">{"Best for business sites"}</span><h3>{"WordPress"}</h3><p>{"Content-rich business sites your team can edit easily."}</p></div>
              </article>
              <article className="wd-pf pf-shop">
                <div className="wd-pf-art" aria-hidden="true">
                  <div className="sh-card"><i className="img"></i><i className="t"></i><i className="p"></i><span className="sh-btn"><bdi data-t={"Add to cart"}></bdi></span></div>
                  <span className="sh-cart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4"></circle><circle cx="18" cy="20" r="1.4"></circle><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L22 7H6"></path></svg><b><bdi data-t={"1"}></bdi></b></span>
                </div>
                <div className="wd-pf-txt"><span className="wd-pf-tag">{"Best for online stores"}</span><h3>{"Shopify & WooCommerce"}</h3><p>{"Online stores with payments, shipping and inventory."}</p></div>
              </article>
              <article className="wd-pf pf-wf">
                <div className="wd-pf-art" aria-hidden="true">
                  <div className="wf-canvas"><i className="a"></i><div className="wf-sel"><i></i><i></i><i></i><i></i><span><bdi data-t={"Hero · Section"}></bdi></span></div><i className="b"></i></div>
                  <svg className="wf-cursor" viewBox="0 0 24 24"><path d="M4 3l7 18 2.5-7.5L21 11z" fill="#0a1022" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round"></path></svg>
                </div>
                <div className="wd-pf-txt"><span className="wd-pf-tag">{"Best for marketing sites"}</span><h3>{"Webflow"}</h3><p>{"Design-led marketing sites with visual editing."}</p></div>
              </article>
              <article className="wd-pf pf-next">
                <div className="wd-pf-art" aria-hidden="true">
                  <div className="nx-term"><code><b><bdi data-t={"$"}></bdi></b><bdi data-t={" npm run build"}></bdi></code><code className="ok"><bdi data-t={"✓ Compiled successfully"}></bdi></code><code className="ok"><bdi data-t={"✓ Pages pre-rendered"}></bdi></code><code><b><bdi data-t={"▲"}></bdi></b><bdi data-t={" Ready"}></bdi><span className="nx-caret"></span></code></div>
                </div>
                <div className="wd-pf-txt"><span className="wd-pf-tag">{"Best for speed & web apps"}</span><h3>{"Next.js & React"}</h3><p>{"Very fast custom sites and web apps, built "}<a className="rm-ext" href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" target="_blank" rel="noopener noreferrer">{"search-friendly"}</a>{"."}</p></div>
              </article>
            </div>
          </div>
        </section>

{/* ================= US & INDIA ================= */}
        <section className="gx-section" id="bengaluru">
          <div className="gx-wrap gx-split">
            <div>
              <span className="gx-label wd-label">{"US & India"}</span>
              <h2 className="gx-h2">{"Websites for "}<em>{"US and Indian businesses"}</em></h2>
              <h3 className="gx-h3" style={{ marginTop: "20px" }}>{"For US businesses"}</h3>
              <p className="gx-p">{"We work remotely with US startups, local service businesses and online stores. Email us at "}<a href="mailto:hello@effixlabs.in">{"hello@effixlabs.in"}</a>{" and we'll reply within one business day, or book a Google Meet call with our founder."}</p>
              <h3 className="gx-h3" style={{ marginTop: "20px" }}>{"For Indian businesses"}</h3>
              <p className="gx-p">{"We build websites for businesses across India, and can meet in person in Bengaluru when it helps."}</p>
            </div>
            <div className="gx-blr">
              <div className="gx-blr-card">
                <span className="gx-label wd-label">{"Who we build for"}</span>
                <ul className="gx-blr-areas" aria-label="Industries">
                  <li>{"Startups & SaaS"}</li><li>{"Clinics"}</li><li>{"Real estate"}</li><li>{"D2C brands"}</li><li>{"Restaurants"}</li><li>{"Education"}</li><li>{"B2B services"}</li><li>{"…and more"}</li>
                </ul>
              </div>
              <ul className="gx-blr-points">
                <li><b>{"Content help included"}</b><span>{"Page copy from our "}<a href="/services/content-writing">{"content writing"}</a>{" team if you need it."}</span></li>
                <li><b>{"You own everything"}</b><span>{"Domain, code, content and logins stay in your name."}</span></li>
              </ul>
            </div>
          </div>
        </section>

        <ServicePricing
          titlePlain="Simple, fixed website "
          titleEm="pricing"
          lead="Clear, fixed quotes upfront, from a fast landing page to a full business website or custom build."
          tiers={[
            {
              badge: "Landing Page",
              name: "Landing Page",
              price: "$399 / ₹14,999",
              unit: "one-time",
              summary: "US: $399 | India: ₹14,999 (one-time)",
              items: [
                "1 responsive page with a lead form",
                "Basic on-page SEO, sitemap and metadata",
                "Tested in Google PageSpeed Insights before launch",
                "2 rounds of revisions",
                "You own the domain, code and logins",
              ],
              ctaText: "Request a Landing Page →",
            },
            {
              badge: "Business Website",
              name: "Business Website",
              price: "$999 / ₹39,999",
              unit: "one-time · starting",
              summary: "US: from $999 | India: from ₹39,999 (one-time)",
              items: [
                "5 to 10 pages with an editable CMS",
                "Mobile-first design, contact forms and integrations",
                "On-page SEO, schema and Google Search Console setup",
                "301 redirects if we're replacing an old site",
                "2 rounds of revisions, training and handover",
              ],
              ctaText: "Start a Business Website →",
              highlight: true,
            },
            {
              badge: "E-commerce & Custom",
              name: "Online Store or Custom Build",
              price: "Custom",
              unit: "quote after scoping",
              summary: "Quote after scoping",
              items: [
                "Shopify, WooCommerce or custom Next.js builds",
                "Payment gateways, CRM and other integrations",
              ],
              ctaText: "Discuss Your Build →",
            },
          ]}
          footnote="Every quote is fixed upfront. Domain and hosting are billed by the provider, in your name. US clients pay securely by PayPal. Ongoing maintenance is quoted separately."
        />

        {/* ================= PRICING DISCLAIMER ================= */}
        <section className="gx-section" id="pricing-disclaimer" style={{ paddingTop: 0, paddingBottom: "64px" }}>
          <div className="gx-wrap">
            <div className="gx-note" style={{ marginTop: 0 }}>
              <p className="gx-p-sm">
                <strong>{"Please note:"}</strong>{" we aim for green PageSpeed scores on every site, but the final score depends on your content, images, third-party tools and hosting, so we can't promise an exact number. Google decides rankings, so no one can guarantee a position. We build every site to Google's guidelines and test it before launch."}
              </p>
            </div>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="gx-section gx-tint" id="faq">
          <div className="gx-wrap gx-faq-grid">
            <div className="gx-faq-intro">
              <span className="gx-label wd-label">{"FAQ"}</span>
              <h2 className="gx-h2">{"Website design & development "}<em>{"questions"}</em></h2>
              <p className="gx-p">{"Can’t find your answer? Use the form below and we’ll reply within one business day."}</p>
            </div>
            <div className="faq-accordion-wrap gx-faq">
              <ServiceFaq items={FAQS} />
            </div>
          </div>
        </section>

        {/* ================= RELATED ================= */}
        <section className="gx-section gx-related-sec" id="related">
          <div className="gx-wrap">
            <span className="gx-label wd-label">{"Related services"}</span>
            <div className="gx-related">
              <a href="/services/google-business-profile"><span aria-hidden="true">{"01"}</span>{"Google Business Profile Optimisation"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/reddit-marketing"><span aria-hidden="true">{"02"}</span>{"Reddit Marketing"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/seo-aeo-services"><span aria-hidden="true">{"03"}</span>{"SEO & AEO Services"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/content-writing"><span aria-hidden="true">{"04"}</span>{"Content Writing"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          {" "}
          <div className="container">
            {" "}
            <div className="cta-form-container gx-glass-stage">
              <span className="gx-orb gx-orb-1" aria-hidden="true"></span><span className="gx-orb gx-orb-2" aria-hidden="true"></span><span className="gx-orb gx-orb-3" aria-hidden="true"></span>
              {" "}
              {" "}
              <div className="cta-left-content">
                {" "}
                <div className="gx-glass-pill">
                  {" LET’S BUILD YOUR WEBSITE "}
                </div>
                {" "}
                <h2 className="cta-title">
                  {" A Website That "}
                  <em>
                    {"Works as Hard as You Do."}
                  </em>
                  {" "}
                </h2>
                {" "}
                <p className="cta-desc">
                  {" Tell us about your business and the website you have in mind. We’ll reply within one business day with ideas, a timeline and a quote. "}
                </p>
                {" "}
                <p className="cta-desc">
                  {" Prefer email? Write to us at "}
                  <a href="mailto:hello@effixlabs.in">{"hello@effixlabs.in"}</a>
                  {" with your business, your market (US or India) and what you need. "}
                </p>
                {" "}
                <div className="gx-cta-facts">
                  {" "}
                  <div>
                    
                    <strong>
                      {"Direct Email:"}
                    </strong>
                    {" "}
                    <a href="mailto:hello@effixlabs.in">
                      {"hello@effixlabs.in"}
                    </a>
                  </div>
                  {" "}
                  <div>
                    
                    <strong>
                      {"Response Time:"}
                    </strong>
                    {" Within 1 business day"}
                  </div>
                  {" "}
                  <div>
                    
                    <strong>
                      {"Privacy:"}
                    </strong>
                    {" We never share or sell your business information"}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <form className="gbp-form" id="webEnquiryForm" data-effix-form="Website Design &amp; Development">
                {" "}
                <div className="form-row-2">
                  {" "}
                  <div className="form-group">
                    {" "}
                    <label className="form-label" htmlFor="fullName">
                      {"Full Name *"}
                    </label>
                    {" "}
                    <input className="form-input" type="text" id="fullName" name="fullName" autoComplete="name" required placeholder="Sarah Jenkins" />
                    {" "}
                  </div>
                  {" "}
                  <div className="form-group">
                    {" "}
                    <label className="form-label" htmlFor="workEmail">
                      {"Work Email *"}
                    </label>
                    {" "}
                    <input className="form-input" type="email" id="workEmail" name="workEmail" autoComplete="email" required placeholder="sarah@business.com" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="form-row-2">
                  {" "}
                  <div className="form-group">
                    {" "}
                    <label className="form-label" htmlFor="businessName">
                      {"Brand / Company *"}
                    </label>
                    {" "}
                    <input className="form-input" type="text" id="businessName" name="businessName" autoComplete="organization" required placeholder="Acme Labs" />
                    {" "}
                  </div>
                  {" "}
                  <div className="form-group">
                    {" "}
                    <label className="form-label" htmlFor="websiteUrl">
                      {"Website URL"}
                    </label>
                    {" "}
                    <input className="form-input" type="url" id="websiteUrl" name="websiteUrl" autoComplete="url" placeholder="https://business.com" />
                    {" "}
                  </div>
                  {" "}
                </div>
                {" "}
                <div className="form-group">
                  {" "}
                  <label className="form-label" htmlFor="locationCount">
                    {"What do you need? *"}
                  </label>
                  {" "}
                  <select className="form-select" id="locationCount" name="need" required>
                    <option value="New business website">{"New business website"}</option>
                    <option value="E-commerce store">{"E-commerce store"}</option>
                    <option value="Website redesign">{"Website redesign"}</option>
                    <option value="Landing page">{"Landing page"}</option>
                    <option value="Web app / portal">{"Web app or portal"}</option>
                    <option value="Maintenance">{"Maintenance & support"}</option>
                    <option value="Not sure yet">{"Not sure yet"}</option>
                  </select>
                  {" "}
                </div>
                {" "}
                <div className="form-group">
                  {" "}
                  <label className="form-label" htmlFor="message">
                    {"Message or Requirements *"}
                  </label>
                  {" "}
                  <textarea className="form-textarea" id="message" name="message" rows={3} required placeholder="What your business does, the pages or features you need, any sites you like, and your ideal launch date." defaultValue="" />
                  {" "}
                </div>
                {" "}
                <button type="submit" className="btn-submit" id="submitBtn">
                  {" Send enquiry → "}
                </button>
                {" "}
                <div id="formFeedback" style={{ display: "none", fontSize: "13.5px", padding: "12px", borderRadius: "6px", textAlign: "center", marginTop: "8px" }}></div>
                {" "}
              </form>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </section>
      </main>
      <div className="ab">
        <SiteFooter />
      </div>
      <LegacyScripts id="website-design-development" srcs={SCRIPTS} />
    </>
  );
}
