import Link from "next/link";

const links = [
  ["Lookbook & Reels", "/lookbook"],
  ["Shade Lab", "/shade-lab"],
  ["Studio & Reviews", "/studio"],
  ["Services", "/services"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="brand" href="/" aria-label="Anjali Sain home">
          <img className="brand-logo" src="/images/anjali_sain_brand_logo.jpeg" alt="Anjali Sain Beauty" fetchPriority="high"/>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <Link className="button button-primary header-cta" href="/services#inquiry-desk">Book a Trial</Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link className="brand footer-brand" href="/"><img className="brand-logo footer-brand-logo" src="/images/anjali_sain_brand_logo.jpeg" alt="Anjali Sain Beauty" loading="lazy"/></Link>
          <p>Bridal &amp; soft glam artistry · Bharatpur, Gurugram &amp; Delhi NCR</p>
        </div>
        <nav aria-label="Footer navigation">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <p className="copyright">© Anjali Sain</p>
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, children, level = 1 }: { eyebrow: string; title: string; children: React.ReactNode; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><Heading>{title}</Heading><p className="intro-copy">{children}</p></div>;
}

export const images = {
  hero: "/images/hero_bridal_portrait_rosewater_dew_gold.jpeg",
  artist: "/images/artist_portrait_anjali_sain.jpeg",
  cashmere: "/images/lookbook_cashmere_rose_soft_glam.jpeg",
  bronze: "/images/lookbook_burnished_bronze_sangeet.jpeg",
  velvet: "/images/lookbook_mulberry_velvet_reception.jpeg",
  sunlit: "/images/lookbook_sunlit_petal_dew_haldi.jpeg",
};
