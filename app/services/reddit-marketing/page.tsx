// Reddit Marketing Services — service page (shares the GBP page design system).
import type { Metadata } from "next";
import LegacyScripts from "@/components/LegacyScripts";
import ServiceFaq, { faqPageLd, type FaqItem } from "@/components/ServiceFaq";
import ServicePricing from "@/components/ServicePricing";
import { ldString, webPageLd } from "@/lib/site";
import { SiteFooter, SiteNav } from "@/app/about/chrome";
import "@/app/about/about.css";
import "../google-business-profile/page.css";
import "../google-business-profile/gx.css";
import "./rm.css";
import "./rq.css";

const PAGE_TITLE = "Reddit Marketing Agency for US & Indian Brands | Effix Labs";
const PAGE_DESC =
  "Reddit marketing for US and Indian brands: subreddit research, helpful comments and posts from disclosed accounts you own. From $399 or ₹14,999 a month.";
const PAGE_URL = "https://effixlabs.in/services/reddit-marketing";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: PAGE_URL,
    type: "website",
    images: ["https://effixlabs.in/images/services/reddit-marketing-hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    images: ["https://effixlabs.in/images/services/reddit-marketing-hero.jpg"],
  },
};

const SCRIPTS = [
  "/js/form-guard.js",
  "/js/legacy-shim.js",
  "/js/google-business-profile/01.js",
  "/scripts/lenis.min.js",
  "/js/google-business-profile/02.js",
  "/js/google-business-profile/03.js",
  "/js/reddit-marketing/page.js",
];

const FAQS: FaqItem[] = [
  {
    q: "How much does Reddit marketing cost?",
    a: [
      "Our Starter plan is $399 a month for US brands or ₹14,999 a month for Indian brands, with up to 20 comments and 2 posts a month. Growth is $799 or ₹29,999 a month. Custom programmes are priced after a free Reddit review.",
    ],
  },
  {
    q: "Do you work with US companies?",
    a: [
      "Yes. We work remotely with US brands in US and global subreddits. Email us at ",
      { text: "hello@effixlabs.in", href: "mailto:hello@effixlabs.in" },
      ", and you can book a Google Meet call with our founder whenever you need one.",
    ],
  },
  {
    q: "Why are you cheaper than US Reddit agencies?",
    a: [
      "We're a founder-led team based in India, so our costs are lower. The work follows the same rules: disclosed accounts, value-first replies and honest reporting.",
    ],
  },
  {
    q: "Can I pay per comment?",
    a: [
      "We don't sell comments on their own, because volume without quality is the fastest way to get an account banned. You can add 10 extra comments once a month to any plan.",
    ],
  },
  {
    q: "Can my account get banned?",
    a: [
      "It can happen on Reddit, even with careful work. We reduce the risk by capping comments, following every community's rules and never posting promotional content. See the note under our pricing.",
    ],
  },
  {
    q: "Do you use fake accounts or buy upvotes?",
    a: [
      "No. We only post from clearly identified brand accounts that you own, and we never buy upvotes or use bots.",
    ],
  },
  {
    q: "Is marketing on Reddit allowed?",
    a: [
      "Yes, when it is transparent and follows Reddit's rules and each subreddit's own rules. We check those rules before we post anything.",
    ],
  },
  {
    q: "How long until results appear?",
    a: [
      "Most brands see early signals, such as replies, upvotes and referral visits, in one to two months. Meaningful results in search and leads usually take three months or more.",
    ],
  },
  {
    q: "Will Reddit marketing help with ChatGPT and Google AI Overviews?",
    a: [
      "It can help, because AI tools often draw on public Reddit discussions. No agency can guarantee AI citations, and we don't either.",
    ],
  },
  {
    q: "Can you run Reddit Ads for an Indian business?",
    a: [
      "Yes. We plan, write and manage Reddit Ads campaigns for Indian and international audiences, on their own or alongside organic work.",
    ],
  },
  {
    q: "What if someone posts something negative about my brand?",
    a: [
      "We respond calmly and factually from your disclosed account, report posts that break the rules, and keep monitoring. Trying to bury criticism usually backfires.",
    ],
  },
  {
    q: "Who owns the Reddit accounts?",
    a: [
      "You do. Every account we set up belongs to you, and you keep it if we stop working together.",
    ],
  },
  {
    q: "How do you report results?",
    a: [
      "You get a monthly report covering mentions, sentiment, referral traffic, leads where they can be tracked, and AI search citations.",
    ],
  },
  {
    q: "How do I choose a Reddit marketing agency?",
    a: [
      "Ask how they disclose accounts, how they follow each subreddit's rules, how many comments they post a month, and what they report beyond upvotes. Avoid anyone who sells upvotes, aged accounts or unlimited comments.",
    ],
  },
  {
    q: "Do you use aged or high-karma accounts?",
    a: [
      "No. Bought or rented accounts are a common reason brands get banned. We build karma on your own disclosed brand account through genuinely useful posts and replies.",
    ],
  },
  {
    q: "Can you remove negative Reddit threads from Google?",
    a: [
      "Usually not. Only Reddit or a subreddit's moderators can remove a post, and only if it breaks the rules. We respond openly, report posts that break the rules, and help accurate, useful threads about your brand rank alongside it.",
    ],
  },
  {
    q: "Is Reddit marketing worth it for small businesses?",
    a: [
      "It can be, if your buyers already ask questions on Reddit. Our Starter plan at $399 a month (US) or ₹14,999 a month (India) is built for small teams that want to test it.",
    ],
  },
];

const ORG_LD = {
  "@type": "Organization",
  "@id": "https://effixlabs.in/#org",
  name: "Effix Labs",
  url: "https://effixlabs.in/",
  email: "hello@effixlabs.in",
  founder: { "@type": "Person", name: "Nagarjun" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.linkedin.com/in/nagarjuna-k-r-977ba1329",
    "https://www.instagram.com/effixlabs",
  ],
};

const SERVICE_LD = {
  "@type": "Service",
  "@id": `${PAGE_URL}#service`,
  name: "Reddit Marketing Services for US & Indian Brands",
  serviceType: "Reddit marketing",
  url: PAGE_URL,
  provider: { "@id": "https://effixlabs.in/#org" },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United States" },
  ],
  offers: [
    {
      "@type": "Offer",
      name: "Reddit Starter (US)",
      price: "399",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Reddit Starter (India)",
      price: "14999",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "Reddit Growth (US)",
      price: "799",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Reddit Growth (India)",
      price: "29999",
      priceCurrency: "INR",
    },
    {
      "@type": "Offer",
      name: "Extra 10 comments add-on (US)",
      price: "79",
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Extra 10 comments add-on (India)",
      price: "2999",
      priceCurrency: "INR",
    },
  ],
};

const BREADCRUMB_LD = {
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://effixlabs.in/" },
    { "@type": "ListItem", position: 2, name: "Reddit Marketing", item: PAGE_URL },
  ],
};

const WEBPAGE_LD = webPageLd({
  url: PAGE_URL,
  name: PAGE_TITLE,
  description: PAGE_DESC,
  mainEntityId: SERVICE_LD["@id"],
});

const JSON_LD = ldString([WEBPAGE_LD, ORG_LD, SERVICE_LD, BREADCRUMB_LD, faqPageLd(FAQS)]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON_LD }} />
      <SiteNav />
      <main id="main" className="gx-page rm-page">
        {/* ================= 1. HERO ================= */}
        <section className="gx-hero" id="hero">
          <div className="gx-wrap gx-hero-inner">
            <h1 className="gx-hero-title">
              {"Reddit "}<em>{"Marketing"}</em>{" Services for US & Indian Brands"}
            </h1>
            <p className="gx-hero-lede">
              {"Effix Labs helps brands in the United States and India get found on Reddit, where buyers ask for honest advice. We research the subreddits your customers use, answer their questions from a disclosed brand account that you own, and report what it brings in: visits, leads and mentions in Google and AI search. No bots, no bought upvotes and no hidden accounts."}
            </p>
            <p className="gx-hero-trust">{"Plans from $399 a month (US) or ₹14,999 a month (India)."}</p>
            <div className="gx-hero-ctas">
              <a href="#contact" className="gx-btn gx-btn-dark">{"Talk to us"}<span aria-hidden="true">{" →"}</span></a>
              <a href="#pricing" className="gx-btn gx-btn-ghost">{"See pricing"}</a>
            </div>
          </div>

          {/* Cinematic hero banner */}
          <div className="gx-wrap-wide">
            <div className="rm-banner2" id="rmBanner">
              <div className="rm-b2-copy">
                <span className="rm-b2-kicker">{"Reddit marketing"}</span>
                <p className="rm-b2-title"><span className="rm-b2-light">{"Join the conversation."}</span><br /><strong>{"EARN THE TRUST."}</strong></p>
                <p className="rm-b2-sub"><b>{"Where buyers ask, compare and decide."}</b>{" We help your brand show up with useful, transparent answers in the communities that matter."}</p>
                <a href="#why" className="rm-b2-btn">{"See how it works"}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7"></path></svg></a>
              </div>
              <div className="rm-b2-scene" aria-hidden="true">
                <span className="rm-cloud rm-cloud-1"><i></i><i></i><i></i></span>
                <span className="rm-cloud rm-cloud-2"><i></i><i></i><i></i></span>
                <span className="rm-cloud rm-cloud-3"><i></i><i></i><i></i></span>
                <div className="rm-badge" role="img" aria-label="Reddit marketing services in India: Reddit logo with an upvote">
                  <img className="rm-logo" src="/images/services/reddit-logo.webp" width={450} height={450} alt="Reddit marketing services for US and Indian brands: Reddit logo with an upvote" decoding="async" />
                  <span className="rm-upvote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l7.5 8.5H15V20H9v-7.5H4.5z" fill="#ff4500"></path></svg></span>
                </div>
                <span className="rm-badge-shadow"></span>
                <span className="rm-chip rm-chip-a"><b><bdi data-t={"▲"}></bdi></b><bdi data-t={" Top comment"}></bdi></span>
                <span className="rm-chip rm-chip-b"><bdi data-t={"💬 Helpful answer"}></bdi></span>
                <span className="rm-sphere"></span>
                <span className="rm-cone"></span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="gx-marquee" id="gxMarquee">
          <div className="gx-marquee-track">
            <div className="gx-marquee-set"><span>{"Subreddit research"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Helpful comments"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Native posts"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"AMAs"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Reddit Ads"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"Sentiment tracking"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i><span>{"AI search visibility"}</span><i aria-hidden="true"><bdi data-t={"—"}></bdi></i></div>
          </div>
        </div>

        {/* ================= 2. WHAT IS ================= */}
        <section className="gx-section" id="what-is">
          <div className="gx-wrap gx-split">
            <div>
              <span className="gx-label">{"What it is"}</span>
              <h2 className="gx-h2">{"What are Reddit "}<em>{"marketing services?"}</em></h2>
            </div>
            <div className="gx-split-body">
              <p className="gx-statement">
                {"Reddit marketing services help a brand build visibility and trust inside the communities where its buyers talk. That means finding the right threads, answering questions usefully, publishing native posts, hosting AMAs and running Reddit Ads."}
              </p>
              <p className="gx-p">{"Done well, it works like word of mouth. Done badly, with fake accounts or bought upvotes, it gets posts removed and accounts banned. We only do the first kind."}</p>
            </div>
          </div>
        </section>

        {/* ================= 3. COMMON PROBLEMS WE FIX (MERGED) ================= */}
        <section className="gx-section gx-tint rm-split-sec" id="problems">
          <div className="gx-wrap rm-split">
            <div className="rm-split-copy">
              <span className="gx-label">{"Problems we solve"}</span>
              <h2 className="gx-h2">{"Common Reddit problems "}<em>{"we fix"}</em></h2>
              <ul className="rm-bullets">
                <li><b>{"Posts removed or accounts banned:"}</b>{" we read each subreddit's rules first and post only from disclosed accounts."}</li>
                <li><b>{"A thread asking \"Is [brand] a scam?\" ranks for your name:"}</b>{" we respond openly, report posts that break the rules, and keep monitoring."}</li>
                <li><b>{"Your brand is missing from ChatGPT and Google AI answers:"}</b>{" we add genuinely useful answers to the threads those tools tend to draw on."}</li>
                <li><b>{"Your posts sound like ads:"}</b>{" we write value-first replies in plain language, and you approve the messaging."}</li>
              </ul>
            </div>
            <div className="rm-card rm-card-pain" aria-hidden="true">
              <div className="rm-pain-search"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg><span><bdi data-t={"your brand"}></bdi></span><span className="rm-pain-tag"><bdi data-t={"Reddit"}></bdi></span></div>
              <div className="rm-pain-result">
                <span className="rm-pain-vote"><b><bdi data-t={"▲"}></bdi></b><em><bdi data-t={"312"}></bdi></em></span>
                <div><span className="rm-pain-sub"><bdi data-t={"r/india · 2 yr ago"}></bdi></span><strong><bdi data-t={"Is [your brand] a scam?"}></bdi></strong><span className="rm-pain-meta"><bdi data-t={"148 comments · Top result"}></bdi></span></div>
              </div>
              <div className="rm-pain-row">
                <span className="rm-pain-chip rm-chip-red"><bdi data-t={"⊘ Post removed by moderators"}></bdi></span>
                <span className="rm-pain-chip rm-chip-amber"><bdi data-t={"Account suspended"}></bdi></span>
              </div>
              <div className="rm-pain-ai"><span className="rm-pain-ai-tag"><bdi data-t={"✦ AI answer"}></bdi></span><span className="rm-ln"></span><span className="rm-ln s"></span><span className="rm-pain-miss"><bdi data-t={"Your brand: not mentioned"}></bdi></span></div>
              <span className="rm-float rm-f1"></span><span className="rm-float rm-f2"></span><span className="rm-float rm-f3"></span>
            </div>
          </div>
        </section>

        {/* ================= 4. WHY REDDIT MATTERS ================= */}
        <section className="gx-section rq-sec" id="why">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label rq-label">{"Why Reddit matters"}</span>
              <h2 className="gx-h2">{"Why Reddit matters for Google, "}<em>{"AI search and buyer trust"}</em></h2>
              <p className="gx-lead">{"Pick a question a buyer might ask, then see where the answers come from."}</p>
            </div>
            <div className="rq" id="rqPlay">
              <div className="rq-console">
                <div className="rq-bar">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="M20 20l-4-4"></path></svg>
                  <span className="rq-query" aria-hidden="true"><bdi data-t={"best crm for a small team"} id="rqQ"></bdi><span className="rq-caret"></span></span>
                  <button type="button" className="rq-go" id="rqGo"><span className="rq-go-l">{"Ask the internet"}</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
                </div>
                <div className="rq-chips"><span className="rq-chips-label" aria-hidden="true"><bdi data-t={"Try"}></bdi></span>
                  <button type="button" className="rq-chip is-on" data-q="0" aria-label="Example question about choosing software"><bdi data-t={"best crm for a small team"}></bdi></button>
                  <button type="button" className="rq-chip" data-q="1" aria-label="Example question about whether an app is safe"><bdi data-t={"is this budgeting app safe?"}></bdi></button>
                  <button type="button" className="rq-chip" data-q="2" aria-label="Example question about buying a product"><bdi data-t={"running shoes for flat feet"}></bdi></button>
                </div>
              </div>
              <div className="rq-panes">
                <article className="rq-pane">
                  <div className="rq-scene rq-serp" aria-hidden="true">
                    <span className="rq-tag"><bdi data-t={"Google"}></bdi></span><span className="rq-top"><bdi data-t={"#1"}></bdi></span>
                    <div className="rq-r a"><b></b><i></i></div><div className="rq-r b"><b></b><i></i></div>
                    <div className="rq-rd"><span className="rq-ico"><bdi data-t={"r/"}></bdi></span><div><em><bdi data-t={"reddit.com › r/startups"} className="rq-s1"></bdi></em><strong><bdi data-t={"Which CRM do small teams actually use?"} className="rq-t1"></bdi></strong></div></div>
                  </div>
                  <div className="rq-body"><span className="rq-step" aria-hidden="true"><bdi data-t={"01 · SEARCH"}></bdi></span><h3 className="rq-t">{"Google search results"}</h3><p className="rq-p">{"Reddit threads often appear for 'best', 'vs' and 'review' searches. A helpful answer in a thread that ranks can keep sending visitors for as long as the thread ranks."}</p></div>
                </article>
                <article className="rq-pane">
                  <div className="rq-scene rq-ai" aria-hidden="true">
                    <span className="rq-tag"><bdi data-t={"AI answer"}></bdi></span>
                    <div className="rq-ans"><span className="rq-spark"><bdi data-t={"✦"}></bdi></span><span className="rq-ans-t"><bdi data-t={""} className="rq-t2"></bdi></span></div>
                    <div className="rq-cite"><span className="rq-ico"><bdi data-t={"r/"}></bdi></span><bdi data-t={"Sources · reddit.com"}></bdi></div>
                  </div>
                  <div className="rq-body"><span className="rq-step" aria-hidden="true"><bdi data-t={"02 · ASK AI"}></bdi></span><h3 className="rq-t">{"AI answers"}</h3><p className="rq-p">{"AI assistants and Google's AI features draw on public Reddit discussions."}</p></div>
                </article>
                <article className="rq-pane">
                  <div className="rq-scene rq-th" aria-hidden="true">
                    <span className="rq-tag"><bdi data-t={"Reddit"}></bdi></span>
                    <div className="rq-post">
                      <div className="rq-vote"><button type="button" className="rq-up" tabIndex={-1} aria-hidden="true"><bdi data-t={"▲"}></bdi></button><b className="rq-count"><bdi data-t={"128"} className="rq-n"></bdi></b><span><bdi data-t={"▼"}></bdi></span></div>
                      <div><em><bdi data-t={"r/smallbusiness"} className="rq-s3"></bdi></em><strong><bdi data-t={"Small team here. Which CRM did you stick with?"} className="rq-t3"></bdi></strong></div>
                    </div>
                    <div className="rq-cm c1"><i></i><bdi data-t={"We tried three. The simple one won because people actually used it."} className="rq-c1"></bdi></div>
                    <div className="rq-cm c2"><i></i><bdi data-t={"Check the pricing once you add seats."} className="rq-c2"></bdi></div>
                  </div>
                  <div className="rq-body"><span className="rq-step" aria-hidden="true"><bdi data-t={"03 · READ THE THREAD"}></bdi></span><h3 className="rq-t">{"Peer trust"}</h3><p className="rq-p">{"Many people add 'reddit' to their searches to find honest opinions. They use it to research products, compare alternatives and read real experiences before they buy."}</p></div>
                </article>
              </div>
              <p className="rq-verdict" aria-hidden="true"><bdi data-t={"Same question. Reddit showed up in all three places."}></bdi><b><bdi data-t={"3 / 3"}></bdi></b></p>
            </div>
            <p className="rq-foot">{"Reddit’s rules require authentic participation and prohibit spam and vote manipulation, and every community sets its own rules. Our work is built around both. See "}<a className="rm-ext" href="https://redditinc.com/policies/reddit-rules" target="_blank" rel="noopener noreferrer">{"Reddit Rules"}</a>{", Reddit’s guidance on "}<a className="rm-ext" href="https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam" target="_blank" rel="noopener noreferrer">{"spam"}</a>{" and on "}<a className="rm-ext" href="https://support.reddithelp.com/hc/en-us/articles/360043066412" target="_blank" rel="noopener noreferrer">{"vote manipulation"}</a>{"."}</p>
          </div>
        </section>

        {/* ================= PROOF ================= */}
        <section className="gx-section" id="proof" style={{ paddingTop: 0 }}>
          <div className="gx-wrap gx-split">
            <div>
              <span className="gx-label">{"Proof"}</span>
              <h2 className="gx-h2">{"We practise "}<em>{"what we sell"}</em></h2>
            </div>
            <div className="gx-split-body">
              <p className="gx-statement">
                {'Our own guide, "How Does Reddit Marketing Help Brands Appear in AI Search", ranks on Google\'s first page for "reddit marketing for ai search", with an average position of 8.8 (Google Search Console, last 3 months to December 2026). We use the same research-first, value-first approach for your brand on Reddit.'}
              </p>
              <div className="gx-table-wrap" style={{ marginTop: "20px", marginBottom: "20px" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/services/search-console-reddit-blog.webp"
                  alt={'Google Search Console showing the Effix Labs Reddit marketing guide at average position 8.8 for "reddit marketing for ai search"'}
                  width={2000}
                  height={666}
                  loading="lazy"
                  decoding="async"
                  style={{ display: "block", width: "100%", height: "auto" }}
                />
              </div>
              <div className="gx-hero-ctas" style={{ justifyContent: "flex-start", marginTop: "12px" }}>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a href="/blog/reddit-marketing-for-ai-search" className="gx-btn gx-btn-ghost">{"Read the guide"}<span aria-hidden="true">{" →"}</span></a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 5. MISTAKES TABLE ================= */}
        <section className="gx-section gx-tint" id="mistakes">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label">{"Common mistakes"}</span>
              <h2 className="gx-h2">{"Why brands get banned or ignored "}<em>{"on Reddit"}</em></h2>
              <p className="gx-lead">{"Most failed Reddit campaigns make the same mistakes. Our audit checks for every one of them."}</p>
            </div>
            <div className="gx-table-wrap" role="region" aria-label="Common Reddit marketing mistakes" tabIndex={0}>
              <table className="gx-table">
                <thead><tr><th scope="col">{"Mistake"}</th><th scope="col">{"What happens"}</th><th scope="col">{"Risk"}</th></tr></thead>
                <tbody>
                  <tr><td>{"Buying upvotes or using bot accounts"}</td><td data-label="What happens">{"Removals, account bans and public call-outs"}</td><td data-label="Risk"><span className="gx-pill gx-pill-high"><i aria-hidden="true"><bdi data-t={"▲"}></bdi></i>{"High"}</span></td></tr>
                  <tr><td>{"Undisclosed brand or employee accounts"}</td><td data-label="What happens">{"Lost trust when communities notice, and they usually do"}</td><td data-label="Risk"><span className="gx-pill gx-pill-high"><i aria-hidden="true"><bdi data-t={"▲"}></bdi></i>{"High"}</span></td></tr>
                  <tr><td>{"Posting ads disguised as advice"}</td><td data-label="What happens">{"Downvotes, removals and lasting negative threads"}</td><td data-label="Risk"><span className="gx-pill gx-pill-high"><i aria-hidden="true"><bdi data-t={"▲"}></bdi></i>{"High"}</span></td></tr>
                  <tr><td>{"Ignoring subreddit rules"}</td><td data-label="What happens">{"Posts removed and accounts banned from that community"}</td><td data-label="Risk"><span className="gx-pill gx-pill-med"><i aria-hidden="true"><bdi data-t={"●"}></bdi></i>{"Medium"}</span></td></tr>
                  <tr><td>{"Same message pasted across many subreddits"}</td><td data-label="What happens">{"Flagged as spam by moderators and filters"}</td><td data-label="Risk"><span className="gx-pill gx-pill-med"><i aria-hidden="true"><bdi data-t={"●"}></bdi></i>{"Medium"}</span></td></tr>
                  <tr><td>{"Not replying to criticism"}</td><td data-label="What happens">{"Negative threads rank in Google with no brand response"}</td><td data-label="Risk"><span className="gx-pill gx-pill-med"><i aria-hidden="true"><bdi data-t={"●"}></bdi></i>{"Medium"}</span></td></tr>
                </tbody>
              </table>
            </div>
            <p className="gx-source">{"Risk levels are Effix Labs’ general guidance, not Reddit data. Official rules: "}<a className="rm-ext" href="https://redditinc.com/policies/reddit-rules" target="_blank" rel="noopener noreferrer">{"Reddit Rules"}</a>{" · "}<a className="rm-ext" href="https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam" target="_blank" rel="noopener noreferrer">{"Spam"}</a>{" · "}<a className="rm-ext" href="https://support.reddithelp.com/hc/en-us/articles/360043066412" target="_blank" rel="noopener noreferrer">{"Vote manipulation"}</a>{"."}</p>
          </div>
        </section>

        {/* ================= 6. WHAT'S INCLUDED ================= */}
        <section className="gx-section" id="included">
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <span className="gx-label">{"What’s included"}</span>
              <h2 className="gx-h2">{"Our Reddit marketing "}<em>{"services"}</em></h2>
            </div>
            <ol className="gx-services">
              <li><span className="gx-svc-n" aria-hidden="true">{"01"}</span><h3 className="gx-svc-t">{"Reddit audit & social listening"}</h3><p>{"Where your brand, competitors and category are already discussed, what people say, and which threads matter most."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"02"}</span><h3 className="gx-svc-t">{"Subreddit & keyword research"}</h3><p>{"The communities your buyers actually use, their rules and culture, and the questions they ask again and again."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"03"}</span><h3 className="gx-svc-t">{"Community content strategy"}</h3><p>{"A plan for each community: what to share, how often, and in which voice, so every post fits."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"04"}</span><h3 className="gx-svc-t">{"Helpful comments & native posts"}</h3><p>{"Genuinely useful answers and original posts from clearly identified brand accounts that you own, always within "}<a className="rm-ext" href="https://redditinc.com/policies/reddit-rules" target="_blank" rel="noopener noreferrer">{"Reddit’s rules"}</a>{". One account per brand, never shared across clients."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"05"}</span><h3 className="gx-svc-t">{"AMAs & launches"}</h3><p>{"Ask-Me-Anything sessions and launch posts planned with moderators, where communities allow them. See the "}<a className="rm-ext" href="https://www.reddit.com/r/IAmA/wiki/index/" target="_blank" rel="noopener noreferrer">{"r/IAmA guidelines"}</a>{"."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"06"}</span><h3 className="gx-svc-t">{"Branded subreddit setup & moderation"}</h3><p>{"Your own community, set up and moderated so customers have a place to ask, share and help each other, following Reddit’s "}<a className="rm-ext" href="https://redditinc.com/policies/moderator-code-of-conduct" target="_blank" rel="noopener noreferrer">{"Moderator Code of Conduct"}</a>{"."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"07"}</span><h3 className="gx-svc-t">{"Reddit Ads management"}</h3><p>{"Reddit Ads management for Indian and international audiences. Built in "}<a className="rm-ext" href="https://ads.reddit.com/" target="_blank" rel="noopener noreferrer">{"Reddit Ads Manager"}</a>{" following the "}<a className="rm-ext" href="https://business.reddithelp.com/" target="_blank" rel="noopener noreferrer">{"Reddit Ads Help Center"}</a>{"."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"08"}</span><h3 className="gx-svc-t">{"Reputation & sentiment monitoring"}</h3><p>{"Alerts on brand mentions and fast, calm responses when a thread turns critical, using tools such as "}<a className="rm-ext" href="https://www.business.reddit.com/pro" target="_blank" rel="noopener noreferrer">{"Reddit Pro"}</a>{"."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"09"}</span><h3 className="gx-svc-t">{"Reddit SEO & AI search visibility"}</h3><p>{"Focus on threads that rank in Google and appear in AI answers, linked to your wider "}<a href="/services/seo-aeo-services">{"SEO & AEO"}</a>{" work."}</p></li>
              <li><span className="gx-svc-n" aria-hidden="true">{"10"}</span><h3 className="gx-svc-t">{"Monthly reporting"}</h3><p>{"Mentions, sentiment, referral traffic and AI citations, explained in plain language. Not just upvotes."}</p></li>
            </ol>
          </div>
        </section>

        {/* ================= 7. PROCESS ================= */}
        <section className="gx-section gx-tint" id="process">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label">{"Our process"}</span>
              <h2 className="gx-h2">{"How our Reddit marketing "}<em>{"works"}</em></h2>
            </div>
            <ol className="rm-steps" id="rmSteps">
              <li className="rm-step">
                <div className="rm-step-top"><span className="rm-step-n" aria-hidden="true">{"01"}</span><span className="rm-step-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="6.5"></circle><path d="M20 20l-4-4"></path></svg></span></div>
                <h3 className="rm-step-t">{"Discovery"}</h3>
                <p className="rm-step-d">{"Your goals, audience, products, and what you can and can’t say publicly."}</p>
                <span className="rm-step-bar" aria-hidden="true"></span>
              </li>
              <li className="rm-step">
                <div className="rm-step-top"><span className="rm-step-n" aria-hidden="true">{"02"}</span><span className="rm-step-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5h6M9 3h6v4H9z"></path><path d="M7 5H5v16h14V5h-2"></path><path d="M9 13l2 2 4-4"></path></svg></span></div>
                <h3 className="rm-step-t">{"Reddit audit"}</h3>
                <p className="rm-step-d">{"Mentions, competitors, sentiment, and the threads that rank or get cited."}</p>
                <span className="rm-step-bar" aria-hidden="true"></span>
              </li>
              <li className="rm-step">
                <div className="rm-step-top"><span className="rm-step-n" aria-hidden="true">{"03"}</span><span className="rm-step-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19V5"></path><path d="M4 6h11l-2 3 2 3H4"></path></svg></span></div>
                <h3 className="rm-step-t">{"Strategy"}</h3>
                <p className="rm-step-d">{"Target communities, topics, account setup and a posting rhythm you approve."}</p>
                <span className="rm-step-bar" aria-hidden="true"></span>
              </li>
              <li className="rm-step">
                <div className="rm-step-top"><span className="rm-step-n" aria-hidden="true">{"04"}</span><span className="rm-step-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M5 6h14v9H10l-4 3v-3H5z"></path></svg></span></div>
                <h3 className="rm-step-t">{"Engage"}</h3>
                <p className="rm-step-d">{"Helpful comments and native posts from disclosed accounts, within each community’s rules."}</p>
                <span className="rm-step-bar" aria-hidden="true"></span>
              </li>
              <li className="rm-step">
                <div className="rm-step-top"><span className="rm-step-n" aria-hidden="true">{"05"}</span><span className="rm-step-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4l7 8h-4v8H9v-8H5z"></path></svg></span></div>
                <h3 className="rm-step-t">{"Amplify"}</h3>
                <p className="rm-step-d">{"AMAs, a branded community and Reddit Ads where they add value."}</p>
                <span className="rm-step-bar" aria-hidden="true"></span>
              </li>
              <li className="rm-step">
                <div className="rm-step-top"><span className="rm-step-n" aria-hidden="true">{"06"}</span><span className="rm-step-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20h16"></path><path d="M7 16v-4M12 16V8M17 16v-7"></path></svg></span></div>
                <h3 className="rm-step-t">{"Measure"}</h3>
                <p className="rm-step-d">{"A monthly report on mentions, sentiment, traffic and AI citations. Then we refine."}</p>
                <span className="rm-step-bar" aria-hidden="true"></span>
              </li>
            </ol>
          </div>
        </section>

        {/* ================= 10. COMPARISON ================= */}
        <section className="gx-section" id="comparison">
          <div className="gx-wrap">
            <div className="gx-head">
              <span className="gx-label">{"How we’re different"}</span>
              <h2 className="gx-h2">{"Shortcut tactics vs "}<em>{"the Effix approach"}</em></h2>
            </div>
            <div className="gx-table-wrap" role="region" aria-label="Shortcut Reddit tactics compared with the Effix approach" tabIndex={0}>
              <table className="gx-table gx-compare">
                <thead><tr><th scope="col"><span className="gx-sr">{"Area"}</span></th><th scope="col">{"Shortcut tactics"}</th><th scope="col" className="gx-col-us">{"With Effix Labs"}</th></tr></thead>
                <tbody>
                  <tr><th scope="row">{"Accounts"}</th><td data-label="Shortcut tactics">{"Bought or aged accounts"}</td><td className="gx-col-us" data-label="With Effix Labs">{"Clearly identified accounts you own"}</td></tr>
                  <tr><th scope="row">{"Votes"}</th><td data-label="Shortcut tactics">{"Bought upvotes, vote rings"}</td><td className="gx-col-us" data-label="With Effix Labs">{"Earned through useful contributions only"}</td></tr>
                  <tr><th scope="row">{"Content"}</th><td data-label="Shortcut tactics">{"Ads disguised as advice"}</td><td className="gx-col-us" data-label="With Effix Labs">{"Genuinely helpful answers and posts"}</td></tr>
                  <tr><th scope="row">{"Rules"}</th><td data-label="Shortcut tactics">{"Ignored until there’s a ban"}</td><td className="gx-col-us" data-label="With Effix Labs">{"Checked for every community, every time"}</td></tr>
                  <tr><th scope="row">{"Approval"}</th><td data-label="Shortcut tactics">{"You rarely see what’s posted"}</td><td className="gx-col-us" data-label="With Effix Labs">{"You approve the strategy and key messages"}</td></tr>
                  <tr><th scope="row">{"Reporting"}</th><td data-label="Shortcut tactics">{"Upvotes and impressions"}</td><td className="gx-col-us" data-label="With Effix Labs">{"Mentions, sentiment, traffic and AI citations"}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ================= 11. REDDIT MARKETING FOR US AND INDIAN BRANDS ================= */}
        <section className="gx-section gx-tint" id="audience">
          <div className="gx-wrap gx-split">
            <div>
              <span className="gx-label">{"US & India"}</span>
              <h2 className="gx-h2">{"Reddit marketing for "}<em>{"US and Indian brands"}</em></h2>
              <h3 className="gx-h3" style={{ marginTop: "20px" }}>{"For US brands"}</h3>
              <p className="gx-p">{"We work with US startups, SaaS, D2C and B2B companies in communities like r/SaaS, r/startups, r/smallbusiness and r/Entrepreneur, plus the niche subreddits where your buyers compare tools and ask for recommendations. You get the same disclosed, rules-first approach at a fraction of what many US agencies charge. We're based in India and work remotely. Email us at "}<a href="mailto:hello@effixlabs.in">{"hello@effixlabs.in"}</a>{" and we'll reply within one business day. If you'd like to talk, you can book a Google Meet call directly with our founder, Nagarjun."}</p>
              <h3 className="gx-h3" style={{ marginTop: "20px" }}>{"For Indian brands"}</h3>
              <p className="gx-p">{"We know Indian communities like r/india, r/bangalore, r/developersIndia and r/IndiaInvestments, and the global subreddits where Indian SaaS, D2C and fintech brands find buyers abroad. Some city subreddits don't allow promotion at all, so we check every community's rules before we post."}</p>
            </div>
            <div>
              <h3 className="gx-h3" style={{ marginBottom: "14px" }}>{"Industries we work with"}</h3>
              <ul className="gx-industries">
                <li><b>{"SaaS and tech startups"}</b><span>{"Comparisons, alternatives and “what do you use?” threads"}</span></li>
                <li><b>{"D2C and ecommerce"}</b><span>{"Product reviews, “is it worth it?” and recommendations"}</span></li>
                <li><b>{"Fintech"}</b><span>{"Trust-heavy questions where transparency matters most"}</span></li>
                <li><b>{"Edtech"}</b><span>{"Students and professionals comparing options"}</span></li>
                <li><b>{"Health and wellness, including clinics"}</b><span>{"Careful participation in sensitive topics, with your own expert approving anything medical."}</span></li>
                <li><b>{"Gaming and consumer tech"}</b><span>{"Communities with strong opinions and loyal fans"}</span></li>
                <li><b>{"B2B services"}</b><span>{"Founders and teams asking for vendor advice"}</span></li>
                <li><b>{"Real estate"}</b><span>{"Local neighbourhood and buyer questions"}</span></li>
                <li><b>{"Local businesses"}</b><span>{"City communities asking for recommendations"}</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= 12. WHY EFFIX ================= */}
        <section className="gx-section gx-dark" id="why-effix">
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <span className="gx-label gx-label-dark">{"Why Effix Labs"}</span>
              <h2 className="gx-h2">{"Why choose us as your Reddit marketing "}<em>{"agency"}</em></h2>
            </div>
            <div className="gx-why">
              <div><span className="gx-why-n" aria-hidden="true">{"01"}</span><h3 className="gx-h3">{"Transparent by default"}</h3><p className="gx-p-sm">{"Disclosed brand accounts that you own. No bots, no bought votes, no sock puppets."}</p></div>
              <div><span className="gx-why-n" aria-hidden="true">{"02"}</span><h3 className="gx-h3">{"Community-first"}</h3><p className="gx-p-sm">{"We read the rules and the room before we post anything."}</p></div>
              <div><span className="gx-why-n" aria-hidden="true">{"03"}</span><h3 className="gx-h3">{"You stay in control"}</h3><p className="gx-p-sm">{"You approve the strategy and key messages before anything goes live."}</p></div>
              <div><span className="gx-why-n" aria-hidden="true">{"04"}</span><h3 className="gx-h3">{"Connected to search"}</h3><p className="gx-p-sm">{"Reddit work linked with "}<a href="/services/seo-aeo-services">{"SEO & AEO"}</a>{", "}<a href="/services/content-writing">{"content"}</a>{" and "}<a href="/services/google-business-profile">{"local visibility"}</a>{"."}</p></div>
              <div><span className="gx-why-n" aria-hidden="true">{"05"}</span><h3 className="gx-h3">{"Honest reporting"}</h3><p className="gx-p-sm">{"We report what we can measure, and say so when we can’t."}</p></div>
            </div>
            <p className="gx-disclaimer">{"Our founder, Nagarjun, leads your strategy and approves every key message, supported by a small team that handles research, monitoring and replies."}</p>
            <p className="gx-disclaimer">{"Effix Labs is an independent agency, not affiliated with or endorsed by Reddit, Inc."}</p>
          </div>
        </section>

        {/* ================= 13. PRICING ================= */}
        <ServicePricing
          tinted
          titlePlain="Transparent "
          titleEm="pricing"
          lead="Start small, and scale only when the communities and conversations justify it."
          tiers={[
            {
              badge: "Starter",
              name: "Reddit Starter",
              price: "$399 / ₹14,999",
              unit: "/ month",
              summary: "US: $399/month | India: ₹14,999/month",
              items: [
                "Brand mention audit and 3-5 target subreddits",
                "Disclosed brand account setup and rules check",
                "Up to 20 helpful comments and 2 native posts a month",
                "Monthly report: mentions, sentiment, referral traffic and AI citations",
              ],
              ctaText: "Start with Starter →",
            },
            {
              badge: "Growth",
              name: "Reddit Growth",
              price: "$799 / ₹29,999",
              unit: "/ month",
              summary: "US: $799/month | India: ₹29,999/month",
              items: [
                "Everything in Starter",
                "Up to 10 target subreddits",
                "Up to 40 helpful comments and 4 native posts a month",
                "Ongoing brand and competitor monitoring, with fast responses to critical threads",
                "Monthly report and strategy review call",
              ],
              ctaText: "Start with Growth →",
              highlight: true,
            },
            {
              badge: "Custom",
              name: "Custom",
              price: "Custom",
              unit: "quote",
              summary: "Quote after a free Reddit review",
              items: [
                "AMAs and launches",
                "Branded subreddit setup and moderation",
                "Reddit Ads strategy and management (ad spend billed separately)",
                "Larger multi-subreddit programmes",
              ],
              ctaText: "Request a Custom Scope →",
            },
            {
              badge: "Add-on",
              name: "Extra 10 comments",
              price: "$79 / ₹2,999",
              unit: "once per month",
              summary: "US: $79 | India: ₹2,999. Available once per month on any plan, to keep your account safe.",
              items: [],
              ctaText: "Ask about this add-on →",
            },
          ]}
          footnote="US clients pay securely by PayPal."
        />

        {/* ================= PRICING DISCLAIMER ================= */}
        <section className="gx-section" id="pricing-disclaimer" style={{ paddingTop: "48px", paddingBottom: "48px" }}>
          <div className="gx-wrap">
            <div className="gx-note" style={{ marginTop: 0 }}>
              <p className="gx-p-sm" style={{ marginBottom: "10px" }}>
                <strong>{"Please note:"}</strong>{" Reddit and each subreddit's moderators decide what stays up. Too many comments, or posts that feel promotional, can get content removed or accounts banned, on any plan. That's why we cap comments each month and never trade quality for volume. We follow Reddit's rules and every community's rules, and we do everything we can to keep your account safe, but no one can guarantee that Reddit or a moderator won't remove a post or restrict an account."}
              </p>
              <p className="gx-p-sm">{"All work uses disclosed accounts owned by your brand."}</p>
            </div>
          </div>
        </section>

        {/* ================= REDDIT MARKETING GUIDES ================= */}
        <section className="gx-section" id="guides" style={{ paddingBottom: 0 }}>
          <div className="gx-wrap">
            <div className="gx-head gx-head-left">
              <span className="gx-label">{"Guides"}</span>
              <h2 className="gx-h2">{"Reddit marketing "}<em>{"guides"}</em></h2>
            </div>
            <div className="gx-related">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/blog/reddit-marketing-for-ai-search"><span aria-hidden="true">{"01"}</span>{"How Does Reddit Marketing Help Brands Appear in AI Search"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
            </div>
          </div>
        </section>

        {/* ================= 14. FAQ ================= */}
        <section className="gx-section" id="faq">
          <div className="gx-wrap gx-faq-grid">
            <div className="gx-faq-intro">
              <span className="gx-label">{"FAQ"}</span>
              <h2 className="gx-h2">{"Questions about Reddit "}<em>{"marketing services"}</em></h2>
              <p className="gx-p">{"Can’t find your answer? "}<a href="#contact">{"Ask us directly"}</a>{"."}</p>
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
              <a href="/services/seo-aeo-services"><span aria-hidden="true">{"03"}</span>{"SEO & AEO Services"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/content-writing"><span aria-hidden="true">{"04"}</span>{"Content Writing"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
              <a href="/services/website-design-development"><span aria-hidden="true">{"05"}</span>{"Website Design & Development"}<i aria-hidden="true"><bdi data-t={"→"}></bdi></i></a>
            </div>
          </div>
        </section>

        {/* ================= 15. CONTACT ================= */}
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
                  {" LET’S TALK REDDIT "}
                </div>
                {" "}
                <h2 className="cta-title">
                  {" Find your brand's place "}
                  <em>
                    {"on Reddit"}
                  </em>
                  {" "}
                </h2>
                {" "}
                <p className="cta-desc">
                  {" Tell us about your brand, your market (US or India) and your goals. We'll reply within one business day with where you're mentioned, which communities matter, and where to start. "}
                </p>
                {" "}
                <p className="cta-desc">
                  {" Prefer email? Write to us at "}
                  <a href="mailto:hello@effixlabs.in">{"hello@effixlabs.in"}</a>
                  {" with your brand, your market (US or India) and what you need. "}
                </p>
                {" "}
                <div className="gx-cta-facts">
                  {" "}
                  <div>
                    <strong>{"Direct Email:"}</strong>{" "}
                    <a href="mailto:hello@effixlabs.in">{"hello@effixlabs.in"}</a>
                  </div>
                  {" "}
                  <div>
                    <strong>{"Location:"}</strong>{" Bengaluru, Karnataka"}
                  </div>
                  {" "}
                  <div>
                    <strong>{"Response Time:"}</strong>{" Within 1 business day"}
                  </div>
                  {" "}
                  <div>
                    <strong>{"Privacy:"}</strong>{" We never share or sell your business information"}
                  </div>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {" "}
              <form className="gbp-form" id="redditEnquiryForm" data-effix-form="Reddit Marketing">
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
                    <option value="Organic Reddit presence">{"Organic Reddit presence (comments & posts)"}</option>
                    <option value="Reddit Ads">{"Reddit Ads management"}</option>
                    <option value="Reputation monitoring">{"Reputation & sentiment monitoring"}</option>
                    <option value="Full Reddit marketing">{"Full Reddit marketing programme"}</option>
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
                  <textarea className="form-textarea" id="message" name="message" rows={3} required placeholder="Your product, target audience in India, and any subreddits or competitors you know about..." defaultValue="" />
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
      <LegacyScripts id="reddit-marketing" srcs={SCRIPTS} />
    </>
  );
}
