import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CigaretteSeasonalNotice from "../components/CigaretteSeasonalNotice";
import SafeImage from "../components/SafeImage";
import { getLiveMenu } from "../lib/liveMenu";
import { getItemPriceDisplay } from "../lib/itemPricing";
import { SHOW_CIGARETTES } from "../lib/siteConfig";
import styles from "./page.module.css";

const PATH = "/native-cigarettes-springdale";
const PAGE_URL = `https://www.theplanet60.com${PATH}`;
const TITLE = "Native Cigarettes & Native Smokes Springdale Brampton | The Planet 60";
const DESCRIPTION =
  "Native cigarettes and Native smokes at The Planet 60, 1098 Peter Robertson Blvd #10, Springdale, Brampton. Sealed packs and cartons for adults 19+. Open 24 hours.";

const FAQS = [
  {
    q: "Where can I buy Native cigarettes and Native smokes in Springdale, Brampton?",
    a: "The Planet 60 sells Native cigarettes and Native smokes at 1098 Peter Robertson Blvd #10, Brampton, ON L6R 1G6, in Springdale on Peter Robertson Blvd. Adults 19+ need valid government photo ID.",
  },
  {
    q: "Does The Planet 60 sell loose or single cigarettes?",
    a: "No. Cigarettes are sold strictly as sealed packs and cartons. Loose or single cigarettes are not sold.",
  },
  {
    q: "Is the Springdale counter at 1098 Peter Robertson Blvd #10 open 24 hours?",
    a: "Yes. The walk-in at 1098 Peter Robertson Blvd #10 is open 24 hours daily. Bring valid government photo ID showing you are 19 or older.",
  },
  {
    q: "Where do live cigarette prices and availability come from?",
    a: "Product names and prices on this page come from the store live menu. A listed pack or carton is a browsing aid, not a stock promise. Check the card, open the cigarette category, or call +1 (289) 206-0899.",
  },
  {
    q: "Can I walk in or use delivery for cigarette packs in Springdale?",
    a: "Walk-ins welcome at 1098 Peter Robertson Blvd #10. Delivery or walk-in is available; the delivery menu and dispatcher confirm current delivery details. Adults 19+ with valid government photo ID.",
  },
] as const;

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "website",
  },
};

function isCigaretteCategory(category: string): boolean {
  const value = category.trim().toUpperCase();
  return value === "CIGARETTE" || value === "CIGARETTES";
}

export default async function NativeCigarettesSpringdalePage() {
  const { items } = await getLiveMenu();
  const cigarettes = SHOW_CIGARETTES
    ? items.filter((item) => isCigaretteCategory(String(item.category || "")))
    : [];

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.theplanet60.com" },
          { "@type": "ListItem", position: 2, name: "Native Cigarettes Springdale", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <CigaretteSeasonalNotice sticky />
      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <nav className={styles.crumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Native Cigarettes Springdale</span>
            </nav>
            <p className={styles.eyebrow}>Springdale · Packs and cartons · Adults 19+</p>
            <h1 className={styles.heroTitle}>Native Cigarettes & Native Smokes in Springdale, Brampton</h1>
            <p className={styles.heroLead}>
              The Planet 60 at 1098 Peter Robertson Blvd #10 in Springdale, Brampton, sells Native
              cigarettes and Native smokes as sealed packs and cartons. The store is open 24 hours.
              Adults 19+ need valid government photo ID. Loose or single cigarettes are not sold.
            </p>
          </div>
        </section>

        <div className={styles.content}>
          <section className={styles.section} aria-labelledby="live-cigarette-grid-heading">
            <h2 id="live-cigarette-grid-heading">Live cigarette menu</h2>
            <p>
              These cards come from the current Planet 60 cigarette category. Open a card for the
              listed name and price. Packs and cartons only.
            </p>
            {cigarettes.length > 0 ? (
              <div className={styles.grid}>
                {cigarettes.map((item) => {
                  const itemPrice = getItemPriceDisplay(item.price, item.sku);
                  return (
                    <Link key={item.sku || item.slug} href={`/item/${item.slug}`} className={styles.card}>
                      <span className={styles.cardMedia}>
                        {item.image ? (
                          <SafeImage src={item.image} alt={item.name} loading="lazy" className={styles.cardImg} />
                        ) : (
                          item.name.slice(0, 1)
                        )}
                      </span>
                      <span className={styles.cardBody}>
                        <strong className={styles.cardName}>{item.name}</strong>
                        <span className={styles.cardPrice}>{itemPrice.display || "See live menu"}</span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className={styles.fallback}>
                The live cigarette menu is empty or unavailable right now.{" "}
                <Link href="/items/cigarettes">Check the cigarette category</Link>.
              </p>
            )}
          </section>

          <section className={styles.section} aria-labelledby="packs-cartons-heading">
            <h2 id="packs-cartons-heading">Packs & Cartons + Local Visit Details</h2>
            <p>
              The Planet 60 sells sealed cigarette packs and cartons only. Loose or single cigarettes
              are not sold. Confirm the current pack or carton listing on the live menu before you
              travel to Springdale.
            </p>
            <div className={styles.napCard}>
              <strong>Springdale counter</strong>
              <p>The Planet 60</p>
              <p>1098 Peter Robertson Blvd #10, Brampton, ON L6R 1G6</p>
              <p>Open 24 hours daily</p>
              <p>
                Phone: <a href="tel:+12892060899">+1 (289) 206-0899</a>
              </p>
              <p>
                Walk-ins welcome. Delivery or walk-in is available; the delivery menu and dispatcher
                confirm current delivery details. Adults 19+ with valid government photo ID.
              </p>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="related-links-heading">
            <h2 id="related-links-heading">Related cigarette pages</h2>
            <p>
              Use the cigarette category for the current board, and the Native smokes guide when you
              want the longer Springdale terminology notes.
            </p>
            <div className={styles.related}>
              <Link href="/items/cigarettes">Cigarette category</Link>
              <Link href="/resources/native-smokes-guide">Native smokes guide</Link>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="springdale-cigarette-faq">
            <h2 id="springdale-cigarette-faq">Springdale cigarette questions</h2>
            {FAQS.map((faq) => (
              <details key={faq.q} className={styles.faqItem}>
                <summary className={styles.faqQuestion}>{faq.q}</summary>
                <p className={styles.faqAnswer}>{faq.a}</p>
              </details>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
