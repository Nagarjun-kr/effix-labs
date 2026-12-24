// Content Writing Services — service page (shares the GBP/Reddit design system).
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
import "./cw.css";
import "./cw-flow.css";

export const metadata: Metadata = {
  "title": "SEO & AEO Content Writing Services | Effix Labs",
  "description": "Articles that answer real customer questions, written by experienced writers and fact-checked. Built to rank on Google and earn citations in AI answers.",
  "alternates": {
    "canonical": "https://effixlabs.in/services/content-writing"
  },
  "openGraph": {
    "title": "SEO & AEO Content Writing Services | Effix Labs",
    "description": "Articles that answer real customer questions, written by experienced writers and fact-checked. Built to rank on Google and earn citations in AI answers.",
    "url": "https://effixlabs.in/services/content-writing",
    "type": "website",
    "images": [
      "https://effixlabs.in/images/services/service-04-content-writing.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "SEO & AEO Content Writing Services | Effix Labs",
    "description": "Articles that answer real customer questions, written by experienced writers and fact-checked. Built to rank on Google and earn citations in AI answers.",
    "images": [
      "https://effixlabs.in/images/services/service-04-content-writing.jpg"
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
  "/js/content-writing/page.js"
];

const FAQS: FaqItem[] = [
  {
    "q": "How much do blog writing services cost?",
    "a": [
      "Our Starter plan is ₹7,999 per month for 4 SEO blogs of up to 1,500 words each. The Growth plan is ₹14,999 per month for 8 blogs. Service pages and custom work are quoted after we review your website."
    ]
  },
  {
    "q": "Will my blogs and service pages rank on Google?",
    "a": [
      "Our own blogs and our content writing service page rank on Google's first page for their target terms, and we use the same process for you. Google decides rankings, so no one can honestly promise a position. We track your results and report them every month."
    ]
  },
  {
    "q": "My blogs are not ranking. Can you fix them?",
    "a": [
      "Yes. We review your existing blogs and service pages, find why they are not ranking, and update the content, titles, headings and internal links."
    ]
  },
  {
    "q": "How are you different from other content agencies?",
    "a": [
      "You see real ranking data, you approve every brief, every piece is edited and fact-checked by us, our plans show exactly what you get, and you work directly with our founder, backed by a small team."
    ]
  },
  {
    "q": "What is the difference between content writing, copywriting and content marketing?",
    "a": [
      "Content writing informs readers through blogs, articles and guides. Copywriting persuades them to act, on pages such as landing pages and ads. Content marketing is the wider plan of what to publish, where to share it and how to measure it. We offer content writing and website copywriting."
    ]
  },
  {
    "q": "How long does one blog take?",
    "a": [
      "Each blog is delivered within 5 working days after you approve the brief. On the Starter plan, that's one blog a week. Need it sooner? Tell us, and we'll do our best to deliver faster."
    ]
  },
  {
    "q": "Do you use AI to write content?",
    "a": [
      "Yes, as a helper. We plan every piece ourselves: the keyword research, the brief and the angle. AI may help with drafting, then we edit, fact-check and add real experience before delivery. You never get raw AI output."
    ]
  },
  {
    "q": "How many revisions are included?",
    "a": [
      "One round of revisions per piece, within the agreed brief."
    ]
  },
  {
    "q": "Who owns the content?",
    "a": [
      "You do, once it is paid for."
    ]
  },
  {
    "q": "Can you write for my industry?",
    "a": [
      "Yes, for most industries. For health or finance topics, your own expert gives final approval."
    ]
  },
  {
    "q": "Do you work with businesses outside India?",
    "a": [
      "Yes. We work remotely with businesses across India and abroad."
    ]
  }
];

const SERVICE_LD = {
  "@type": "Service",
  "@id": "https://effixlabs.in/services/content-writing#service",
  "name": "Content Writing Services",
  "serviceType": "SEO blog writing, article writing and service page writing",
  "provider": {
    "@id": ORG_ID
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "India"
    },
    {
      "@type": "Place",
      "name": "Worldwide"
    }
  ],
  "description": "SEO blog writing, article writing and service page writing for businesses across India. Every piece starts with keyword research and a brief you approve. We plan it, edit it, fact-check it and optimise it to rank on Google. Plans start at ₹7,999 per month for 4 blogs.",
  "url": "https://effixlabs.in/services/content-writing",
  "offers": [
    {
      "@type": "Offer",
      "name": "Starter",
      "priceCurrency": "INR",
      "price": "7999",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "priceCurrency": "INR",
        "price": "7999",
        "unitText": "MONTH"
      },
      "description": "4 SEO blogs, up to 1,500 words each",
      "url": "https://effixlabs.in/services/content-writing#pricing"
    },
    {
      "@type": "Offer",
      "name": "Growth",
      "priceCurrency": "INR",
      "price": "14999",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "priceCurrency": "INR",
        "price": "14999",
        "unitText": "MONTH"
      },
      "description": "8 SEO blogs, up to 1,500 words each",
      "url": "https://effixlabs.in/services/content-writing#pricing"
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
      "name": "Content Writing Services",
      "item": "https://effixlabs.in/services/content-writing"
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
      <main id="main" className="gx-page rm-page cw-page">
        {/* ================= HERO ================= */}
        <section className="gx-hero" id="hero">
          <div className="gx-wrap gx-hero-inner">
            <h1 className="gx-hero-title">
              {"Content "}<em>{"Writing"}</em>{" Services"}
            </h1>
            <p className="gx-hero-lede">
              {"SEO blog writing, article writing and service page writing for businesses across India. Every piece starts with keyword research and a brief you approve. We plan it, edit it, fact-check it and optimise it to rank on Google. Plans start at ₹7,999 per month for 4 blogs."}
            </p>
            <div className="gx-hero-ctas">
              <a href="#contact" className="gx-btn gx-btn-dark">{"Get a content quote"}<span aria-hidden="true">{" →"}</span></a>
              <a href="#proof" className="gx-btn gx-btn-ghost">{"See our ranking results"}</a>
            </div>
          </div>

          {/* Hero banner — original 3D scene built in CSS */}
          <div className="gx-wrap-wide">
            <div className="cw-banner" id="cwBanner">
              <div className="cw-b-copy">
                <span className="cw-b-kicker">{"Content writing"}</span>
                <p className="cw-b-title"><span className="cw-b-light">{"Words that get found."}</span><br /><strong>{"WRITTEN TO CONVERT."}</strong></p>
                <p className="cw-b-sub"><b>{"Researched, planned and edited by our team."}</b>{" Built around what your customers search for, and what they need to hear before they buy."}</p>
                <a href="#process" className="cw-b-btn">{"See how we write"}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"></path></svg></a>
              </div>
              <div className="cw-b-scene" aria-hidden="true">
                <div className="cw-doc">
                  <div className="cw-doc-bar"><i></i><i></i><i></i><span><bdi data-t={"blog-post-draft.doc"}></bdi></span></div>
                  <div className="cw-doc-body">
                    <span className="cw-doc-h"></span>
                    <span className="cw-doc-l"></span><span className="cw-doc-l"></span><span className="cw-doc-l s"></span>
                    <p className="cw-typing"><span id="cwTyped"><bdi data-t={"How to choose the right CRM for a small team"}></bdi></span><span className="cw-caret"></span></p>
                    <span className="cw-doc-l"></span><span className="cw-doc-l m"></span>
                  </div>
                </div>
                <div className="cw-pen-badge"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l4-1 10-10-3-3L5 16z"></path><path d="M14 7l3 3"></path><path d="M4 20l3.5-3.5"></path></svg></div>
                <span className="cw-chip cw-chip-a"><b><bdi data-t={"✓"}></bdi></b><bdi data-t={" Fact-checked"}></bdi></span>
                <span className="cw-chip cw-chip-b"><bdi data-t={"SEO score · Ready"}></bdi></span>
                <span className="cw-chip cw-chip-c"><bdi data-t={"✍ Human-written"}></bdi></span>
                <span className="cw-orb cw-orb-1"></span><span className="cw-orb cw-orb-2"></span>
                <span className="cw-cone"></span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="gx-marquee" id="gxMarquee">
          <div className="gx-marquee-track">
            <div className="gx-marquee-set"><span>{"Blog posts"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Website copy"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Service pages"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Landing pages"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Product descriptions"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Case studies"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Newsletters"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"LinkedIn posts"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i></div>
          </div>
        </div>

        {/* ================= PROOF TABLE ================= */}
        <section className="gx-section gx-tint" id="proof">
          <div className="gx-wrap">
            <div className="gx-head">
              <h2 className="gx-h2">{"Our own pages rank on Google. "}<em>{"Here's the proof."}</em></h2>
              <p className="gx-lead">{"We use the exact same process on our own website. These numbers are from our Google Search Console."}</p>
            </div>
            <div className="gx-table-wrap" role="region" aria-label="Our own Google Search Console rankings" tabIndex={0}>
              <table className="gx-table">
                <thead>
                  <tr>
                    <th scope="col">{"Page"}</th>
                    <th scope="col">{"Search term"}</th>
                    <th scope="col">{"Average Google position"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Blog: Google December 2026 core update"}</td>
                    <td data-label="Search term">{"google dec core update"}</td>
                    <td data-label="Average Google position">{"4.6"}</td>
                  </tr>
                  <tr>
                    <td>{"Blog: Google December 2026 core update"}</td>
                    <td data-label="Search term">{"dec core update"}</td>
                    <td data-label="Average Google position">{"5.2"}</td>
                  </tr>
                  <tr>
                    <td>{"Blog: Google December 2026 core update"}</td>
                    <td data-label="Search term">{"google december core update"}</td>
                    <td data-label="Average Google position">{"6.3"}</td>
                  </tr>
                  <tr>
                    <td>{"Blog: Reddit marketing for AI search"}</td>
                    <td data-label="Search term">{"all search terms"}</td>
                    <td data-label="Average Google position">{"8.2 (13% click rate)"}</td>
                  </tr>
                  <tr>
                    <td>{"Service page: Content writing"}</td>
                    <td data-label="Search term">{"all search terms"}</td>
                    <td data-label="Average Google position">{"8.6"}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="gx-source">{"Google Search Console, last 3 months, to December 2026. Positions are averages and change over time."}</p>
            <div className="gx-table-wrap" style={{ marginTop: "20px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/services/search-console-december-core-update.webp"
                alt="Google Search Console queries for the Effix Labs blog on the Google December 2026 core update, ranking at average positions 4.6 to 10.8"
                width={2000}
                height={852}
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </div>
            <div className="gx-table-wrap" style={{ marginTop: "20px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/services/search-console-performance-overview.webp"
                alt="Google Search Console performance for effixlabs.in over 3 months: 58 clicks, 988 impressions, 5.9% click rate"
                width={2000}
                height={1053}
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </div>
            <div className="gx-table-wrap" style={{ marginTop: "20px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/services/search-console-top-pages.webp"
                alt="Google Search Console top pages for effixlabs.in: homepage at average position 4.6, December core update blog at 8.8, Reddit marketing blog at 8.2"
                width={2000}
                height={604}
                loading="lazy"
                decoding="async"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </div>
            <p className="gx-source">{"These results are on our own site. Your results depend on your website, your competition and your topic, so we never promise a fixed position. What we do promise is the same process, and real numbers every month."}</p>
          </div>
        </section>

        {/* ================= AGENCIES VS US ================= */}
        <section className="gx-section" id="why-effix">
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <h2 className="gx-h2">{"What usually goes wrong with content agencies, "}<em>{"and how we work instead"}</em></h2>
            </div>
            <ul className="gx-industries">
              <li>
                <h3><b>{"You pay every month, but no one shows you if anything ranks"}</b></h3>
                <span>{"We track every blog and page we write in Google Search Console, and share real positions and clicks each month, good or bad."}</span>
              </li>
              <li>
                <h3><b>{"Topics nobody searches for"}</b></h3>
                <span>{"Every topic comes from keyword and search-intent research. You approve the brief before we write a word."}</span>
              </li>
              <li>
                <h3><b>{"Mass-produced content nobody checks"}</b></h3>
                <span>{"Every piece is planned, edited and fact-checked by us, with sources cited. No raw AI output."}</span>
              </li>
              <li>
                <h3><b>{"Not knowing what you pay for"}</b></h3>
                <span>{"Our plans state the number of blogs and the word length up front."}</span>
              </li>
              <li>
                <h3><b>{"Long contracts"}</b></h3>
                <span>{"No long-term lock-in. You can stop anytime with 15 days' notice."}</span>
              </li>
              <li>
                <h3><b>{"Never speaking to the person doing the work"}</b></h3>
                <span>{"Our founder, Nagarjun, leads every project and is your main contact, supported by a small team of writers and editors."}</span>
              </li>
            </ul>
          </div>
        </section>

        {/* ================= WHAT WE WRITE ================= */}
        <section className="gx-section gx-tint" id="included">
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <h2 className="gx-h2">{"What we "}<em>{"write"}</em></h2>
            </div>
            <ol className="gx-services">
              <li>
                <span className="gx-svc-n" aria-hidden="true">{"01"}</span>
                <h3 className="gx-svc-t">{"SEO blog writing"}</h3>
                <p>{"Keyword-researched blogs of up to 1,500 words, written to answer what your customers search for on Google."}</p>
              </li>
              <li>
                <span className="gx-svc-n" aria-hidden="true">{"02"}</span>
                <h3 className="gx-svc-t">{"SEO article writing"}</h3>
                <p>{"In-depth articles and guides that explain a topic fully and earn trust."}</p>
              </li>
              <li>
                <span className="gx-svc-n" aria-hidden="true">{"03"}</span>
                <h3 className="gx-svc-t">{"Service page writing"}</h3>
                <p>{"Pages for each service you sell, written so both Google and your customers understand exactly what you offer and where."}</p>
              </li>
              <li>
                <span className="gx-svc-n" aria-hidden="true">{"04"}</span>
                <h3 className="gx-svc-t">{"Content refresh for pages that aren't ranking"}</h3>
                <p>{"We review blogs and service pages that aren't getting traffic, then update the content, titles, headings and internal links."}</p>
              </li>
              <li>
                <span className="gx-svc-n" aria-hidden="true">{"05"}</span>
                <h3 className="gx-svc-t">{"Website and landing page copy"}</h3>
                <p>{"Clear pages that explain your business and lead visitors to contact you."}</p>
              </li>
            </ol>
          </div>
        </section>

        {/* ================= WHAT'S INCLUDED IN EVERY PIECE ================= */}
        <section className="gx-section" id="whats-included">
          <div className="gx-wrap gx-split">
            <div>
              <h2 className="gx-h2">{"What's included in "}<em>{"every piece"}</em></h2>
            </div>
            <div className="gx-split-body">
              <ul className="rm-bullets">
                <li>{"Keyword and search-intent research"}</li>
                <li>{"A brief you approve before writing starts"}</li>
                <li>{"Planned and edited by us, with AI used only as a drafting helper"}</li>
                <li>{"Fact-checked, with sources cited"}</li>
                <li>{"On-page SEO: title, meta description, headings and internal links"}</li>
                <li>{"Plagiarism check"}</li>
                <li>{"One round of revisions"}</li>
                <li>{"Rankings tracked in Google Search Console"}</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= PRICING ================= */}
        <ServicePricing
          tinted
          label="Pricing"
          titlePlain="Simple content "
          titleEm="pricing"
          lead="Clear plans with the number of blogs and word length stated up front."
          tiers={[
            {
              badge: "Starter",
              name: "Starter",
              price: "₹7,999",
              unit: "/month",
              summary: "4 SEO blogs, up to 1,500 words each",
              items: [],
              ctaText: "Get a content quote →",
            },
            {
              badge: "Growth",
              name: "Growth",
              price: "₹14,999",
              unit: "/month",
              summary: "8 SEO blogs, up to 1,500 words each",
              items: [],
              ctaText: "Get a content quote →",
              highlight: true,
            },
            {
              badge: "Service pages",
              name: "Service pages",
              price: "Quote",
              summary: "Priced per page after we review your website",
              items: [],
              ctaText: "Get a content quote →",
            },
            {
              badge: "Custom",
              name: "Custom",
              price: "Quote",
              summary: "Long-form guides, website copy and content refreshes",
              items: [],
              ctaText: "Get a content quote →",
            },
          ]}
        />

        {/* ================= PROCESS — the page writes itself (scrubber) ================= */}
        <section className="gx-section" id="process">
          <div className="gx-wrap">
            <div className="gx-head">
              <h2 className="gx-h2">{"How our content writing "}<em>{"process works"}</em></h2>
            </div>
            <div className="cf at-1" id="cwFlow">
              <ol className="cf-steps">
                <li className="cf-step is-on"><div className="cf-num" aria-hidden="true"><b><bdi data-t={"01"}></bdi></b><span><bdi data-t={"/ 06"}></bdi></span></div><h3 className="cf-t">{"Discovery"}</h3><p className="cf-d">{"a short call about your business, customers and tone of voice."}</p></li>
                <li className="cf-step"><div className="cf-num" aria-hidden="true"><b><bdi data-t={"02"}></bdi></b><span><bdi data-t={"/ 06"}></bdi></span></div><h3 className="cf-t">{"Keyword research"}</h3><p className="cf-d">{"we find what your customers actually search for."}</p></li>
                <li className="cf-step"><div className="cf-num" aria-hidden="true"><b><bdi data-t={"03"}></bdi></b><span><bdi data-t={"/ 06"}></bdi></span></div><h3 className="cf-t">{"Brief"}</h3><p className="cf-d">{"you approve the topic, keywords and outline."}</p></li>
                <li className="cf-step"><div className="cf-num" aria-hidden="true"><b><bdi data-t={"04"}></bdi></b><span><bdi data-t={"/ 06"}></bdi></span></div><h3 className="cf-t">{"Writing"}</h3><p className="cf-d">{"we draft the full piece, using AI as a helper where useful."}</p></li>
                <li className="cf-step"><div className="cf-num" aria-hidden="true"><b><bdi data-t={"05"}></bdi></b><span><bdi data-t={"/ 06"}></bdi></span></div><h3 className="cf-t">{"Editing and fact-checking"}</h3><p className="cf-d">{"every claim is checked."}</p></li>
                <li className="cf-step"><div className="cf-num" aria-hidden="true"><b><bdi data-t={"06"}></bdi></b><span><bdi data-t={"/ 06"}></bdi></span></div><h3 className="cf-t">{"Delivery and tracking"}</h3><p className="cf-d">{"you get ready-to-publish content, and we track how it ranks."}</p></li>
              </ol>
              <div className="cf-doc" aria-hidden="true">
                <div className="cf-bar"><i></i><i></i><i></i><span className="cf-file"><bdi data-t={"how-to-choose-a-crm.doc"}></bdi></span><span className="cf-status" id="cfStatus"><bdi data-t={"Discovery"}></bdi></span></div>
                <div className="cf-page">
                  <div className="cf-layer cf-notes"><span className="cf-note n1"><bdi data-t={"Audience"}></bdi></span><span className="cf-note n2"><bdi data-t={"Goal"}></bdi></span><span className="cf-note n3"><bdi data-t={"Brand voice"}></bdi></span></div>
                  <div className="cf-layer cf-kw"><span><bdi data-t={"crm for small teams"}></bdi></span><span><bdi data-t={"best crm india"}></bdi></span><span><bdi data-t={"crm pricing"}></bdi></span><span className="intent"><bdi data-t={"Intent · commercial"}></bdi></span></div>
                  <div className="cf-layer cf-outline">
                    <i className="cf-h1"></i>
                    <div className="cf-sec"><span className="cf-h2"><bdi data-t={"What a small team needs"}></bdi></span><div className="cf-lines"><i></i><i></i><i></i></div></div>
                    <div className="cf-sec"><span className="cf-h2"><bdi data-t={"Comparing the options"}></bdi></span><div className="cf-lines"><i></i><i></i><i></i></div></div>
                    <div className="cf-sec"><span className="cf-h2"><bdi data-t={"FAQs"}></bdi><span className="cf-caret"></span></span><div className="cf-lines"><i></i><i></i><i></i></div></div>
                  </div>
                  <div className="cf-layer cf-edit"><span className="cf-del"><bdi data-t={"very unique"}></bdi></span><span className="cf-ins"><bdi data-t={"distinctive"}></bdi></span><span className="cf-check"><bdi data-t={"Fact-checked"}></bdi></span><span className="cf-check"><bdi data-t={"Sources cited"}></bdi></span><span className="cf-check"><bdi data-t={"On-page SEO"}></bdi></span></div>
                  <div className="cf-layer cf-chart"><svg viewBox="0 0 300 44" preserveAspectRatio="none"><path d="M0 40 C 50 38, 80 34, 120 30 S 190 18, 230 12 S 280 4, 300 2"></path></svg><em><bdi data-t={"Clicks ↑"}></bdi></em></div>
                  <span className="cf-stamp"><bdi data-t={"Published"}></bdi></span>
                </div>
              </div>
              <div className="cf-scrub">
                <div className="cf-track">
                  <input className="cf-range" id="cfRange" type="range" min="1" max="6" step="1" defaultValue="1" aria-label="Content writing process step" aria-valuetext="Step 1 of 6: Discovery" />
                  <div className="cf-ticks" aria-hidden="true"><button type="button" className="cf-tick is-on" tabIndex={-1} data-step="1"><b><bdi data-t={"01"}></bdi></b><span><bdi data-t={"Discover"}></bdi></span></button><button type="button" className="cf-tick" tabIndex={-1} data-step="2"><b><bdi data-t={"02"}></bdi></b><span><bdi data-t={"Research"}></bdi></span></button><button type="button" className="cf-tick" tabIndex={-1} data-step="3"><b><bdi data-t={"03"}></bdi></b><span><bdi data-t={"Brief"}></bdi></span></button><button type="button" className="cf-tick" tabIndex={-1} data-step="4"><b><bdi data-t={"04"}></bdi></b><span><bdi data-t={"Write"}></bdi></span></button><button type="button" className="cf-tick" tabIndex={-1} data-step="5"><b><bdi data-t={"05"}></bdi></b><span><bdi data-t={"Edit"}></bdi></span></button><button type="button" className="cf-tick" tabIndex={-1} data-step="6"><b><bdi data-t={"06"}></bdi></b><span><bdi data-t={"Publish"}></bdi></span></button></div>
                </div>
              </div>
            </div>
            <p className="gx-source">{"We work remotely with businesses across India and abroad. Briefs, drafts and feedback are shared online, and calls are set at a time that suits you."}</p>
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="gx-section gx-tint" id="faq">
          <div className="gx-wrap gx-faq-grid">
            <div className="gx-faq-intro">
              <span className="gx-label">{"FAQ"}</span>
              <h2 className="gx-h2">{"Questions about our content writing "}<em>{"services"}</em></h2>
            </div>
            <div className="faq-accordion-wrap gx-faq">
              <ServiceFaq items={FAQS} />
            </div>
          </div>
        </section>

        {/* ================= RELATED ================= */}
        <section className="gx-section gx-related-sec" id="related">
          <div className="gx-wrap">
            <span className="gx-label">{"Related services"}</span>
            <div className="gx-related">
              <a href="/services/google-business-profile"><span aria-hidden="true">{"01"}</span>{"Google Business Profile Optimisation"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/reddit-marketing"><span aria-hidden="true">{"02"}</span>{"Reddit Marketing"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/seo-aeo-services"><span aria-hidden="true">{"03"}</span>{"SEO & AEO Services"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/website-design-development"><span aria-hidden="true">{"05"}</span>{"Website Design & Development"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
            </div>
          </div>
        </section>

        {/* ================= CLOSING / CONTACT ================= */}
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
                  {" LET’S TALK CONTENT "}
                </div>
                {" "}
                <h2 className="cta-title">
                  {" Want content that shows up on "}
                  <em>
                    {"Google?"}
                  </em>
                  {" "}
                </h2>
                {" "}
                <p className="cta-desc">
                  {" Tell us about your business, and we'll suggest your first 4 blog topics. "}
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
              <form className="gbp-form" id="contentEnquiryForm" data-effix-form="Content Writing">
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
                    <option value="SEO blog content">{"SEO blogs & articles"}</option>
                    <option value="Website copy">{"Website copy & service pages"}</option>
                    <option value="Product descriptions">{"Product & category descriptions"}</option>
                    <option value="Case studies / whitepapers">{"Case studies & whitepapers"}</option>
                    <option value="Content refresh">{"Refresh existing content"}</option>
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
                  <textarea className="form-textarea" id="message" name="message" rows={3} required placeholder="What do you sell, who are your readers, and what content do you need (topics, volume, deadlines)?" defaultValue="" />
                  {" "}
                </div>
                {" "}
                <button type="submit" className="btn-submit" id="submitBtn">
                  {" Get a content quote → "}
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
      <LegacyScripts id="content-writing" srcs={SCRIPTS} />
    </>
  );
}
