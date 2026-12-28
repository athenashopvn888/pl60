import { SHOW_CIGARETTES, cigaretteSafeContent } from "../lib/siteConfig";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <div className={styles.brand}>THE PLANET 60</div>
            <p className={styles.desc}>
              {cigaretteSafeContent("Your local cannabis dispensary at 1098 Peter Robertson Blvd #10, Brampton. Visit The Planet 60 for premium flower, edibles, vapes, cigarettes, accessories, and more. Open 24 Hours.")}
            </p>
            <div className={styles.buttons}>
              <Link href="/#menu" className={styles.btnPrimary}>
                View Menu
              </Link>
            </div>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact Info</h3>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Address:</span>
              <span>1098 Peter Robertson Blvd #10</span>
              <span>Brampton, ON L6R 1G6</span>
              <span>Canada</span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Phone:</span>
              <span>
                <a href="tel:+12892060899" style={{ color: "inherit" }}>
                  +1 (289) 206-0899
                </a>
              </span>
            </div>
            <div className={styles.infoBlock}>
              <span className={styles.infoLabel}>Hours:</span>
              <span className={styles.highlight}>Open 24 Hours</span>
            </div>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <nav className={styles.links}>
              <Link href="/">Home</Link>
              <Link href="/exotic">Exotic Flower</Link>
              <Link href="/premium">Premium Flower</Link>
              <Link href="/aaa">AAA+ Flower</Link>
              <Link href="/aa">AA Flower</Link>
              <Link href="/budget">Budget Flower</Link>
              <Link href="/items/edibles">Edibles</Link>
              {SHOW_CIGARETTES ? (<Link href="/items/cigarettes">Cigarettes</Link>) : null}
              <Link href="/items/vapes">Nic Vape</Link>
              <Link href="/items/vape-disposables">THC Vape</Link>
              <Link href="/items/magic">Magic Stuff</Link>
              <Link href="/resources">Resources</Link>
              <Link href="/guides">Guides</Link>
              <Link href="/resources/peter-robertson-visit-guide">Peter Robertson Visit Guide</Link>
              <Link href="/resources/planet60-flower-tier-guide">Flower Tier Guide</Link>
              <Link href="/resources/magic-stuff-menu-guide">Magic Stuff Guide</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/hours">Store Hours</Link>
              <Link href="/visit">Visit &amp; Directions</Link>
              <Link href="/delivery">DELIVERY MENU</Link>
              <Link href="/info/brampton-weed-dispensary">Brampton Dispensary</Link>
              <Link href="/info/cheap-weed-brampton">Cheap Weed Brampton</Link>
              {SHOW_CIGARETTES ? (<Link href="/info/native-cigarettes-brampton">Native Cigarettes</Link>) : null}
              {SHOW_CIGARETTES ? (<Link href="/native-cigarettes-springdale">Native Cigarettes Springdale</Link>) : null}
              <Link href="/info/nicotine-vapes-brampton">Nicotine Vapes Brampton</Link>
              <Link href="/info/weed-store-near-brampton">Weed Store Near Brampton</Link>
              <Link href="/weed-dispensary-brampton/">
                The Planet 60 Weed Dispensary in Brampton
              </Link>
              <Link href="/contact">Contact Us</Link>
            </nav>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            Copyright {new Date().getFullYear()} The Planet 60. Must be 19+ to
            enter. Adults 19+ only.
          </p>
        </div>
      </div>
    </footer>
  );
}
