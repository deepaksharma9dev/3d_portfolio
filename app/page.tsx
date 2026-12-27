import type { Metadata } from "next";
import Link from "next/link";
import { images, PageIntro } from "./components/site-chrome";
import { LookbookGrid, ReviewGrid, ShadeCustomizer } from "./components/portfolio-interactions";

export const metadata: Metadata = {
  title: "Anjali Sain | Bridal Makeup Artist in Bharatpur, Gurugram & Delhi NCR",
  alternates: { canonical: "/" },
  description: "Anjali Sain is a bridal makeup artist serving Bharatpur, Gurugram, and Delhi NCR with luminous bridal looks, soft glam, and personalized makeup trials.",
  keywords: ["Anjali Sain bridal makeup artist Bharatpur", "Anjali Sain bridal makeup artist Gurugram", "Anjali Sain bridal makeup artist Delhi NCR", "wedding makeup artist", "soft glam makeup", "bridal makeup trial"],
  openGraph: { title: "Anjali Sain | Bridal Makeup Artist in Bharatpur, Gurugram & Delhi NCR", description: "Luminous, skin-first bridal makeup and soft glam by Anjali Sain for weddings in Bharatpur, Gurugram, and Delhi NCR.", type: "website", locale: "en_IN" },
};

export default function Home() {
  return <>
    <main>
      <section className="home-hero section-wrap">
        <div className="hero-copy"><p className="eyebrow eyebrow-chip">Bridal &amp; soft glam atelier</p><h1>Luminous skin,<br/><em>sculpted in soft light.</em></h1><p className="intro-copy">Anjali Sain crafts weightless bridal artistry and editorial soft glam for wedding celebrations in Bharatpur, Gurugram, and across Delhi NCR.</p><div className="hero-actions"><Link className="button button-primary" href="/services#inquiry-desk">Book a bridal trial <span aria-hidden="true">↗</span></Link><Link className="button button-outline" href="/lookbook">Explore the lookbook</Link></div><p className="hero-note">Skin-first artistry · Bharatpur · Gurugram · Delhi NCR</p></div>
        <div className="hero-visual"><div className="hero-image"><img src={images.hero} alt="Anjali Sain bridal makeup look with luminous skin and soft gold tones" fetchPriority="high"/><span className="image-note">The signature look <b>Rosewater Dew &amp; Gold</b></span></div><span className="hero-orbit orbit-one"/><span className="hero-orbit orbit-two"/><div className="hero-stamp">ANJALI<br/><span>SAIN</span><small>BEAUTY ATELIER</small></div></div>
      </section>

      <section className="trust-strip" aria-label="Atelier highlights"><div><strong>140+</strong><span>brides styled</span></div><div><strong>4.9 / 5</strong><span>client rating</span></div><div><strong>14 hr</strong><span>wear tested</span></div><div><strong>Skin first</strong><span>custom artistry</span></div></section>

      <section className="section-wrap section-block" id="lookbook"><PageIntro level={2} eyebrow="A curated portfolio · 3D motion reels" title="Looks that feel like you">Explore signature bridal, soft glam, sangeet, and daytime looks, each designed for luminous skin and real celebration.</PageIntro><LookbookGrid compact/><div className="section-link"><Link className="text-link" href="/lookbook">View all looks and reels <span aria-hidden="true">↗</span></Link></div></section>

      <section className="shade-home"><div className="section-wrap section-block"><PageIntro level={2} eyebrow="Personalized color, made simple" title="Find your bridal shade story">Blend undertone, lip and cheek pigment, lid shimmer, and venue lighting in the interactive shade lab.</PageIntro><ShadeCustomizer/></div></section>

      <section className="section-wrap section-block"><div className="studio-home"><div className="studio-photo"><img src={images.artist} alt="Anjali Sain, bridal makeup artist" loading="lazy"/></div><div><p className="eyebrow">The artist &amp; atelier</p><h2>Skin-first bridal craft with editorial precision.</h2><p>Founded by Anjali Sain, the atelier pairs breathable skin prep with custom-blended pigments that stay luminous through long wedding ceremonies and flash photography.</p><div className="hero-actions"><Link className="button button-primary" href="/studio">Meet the studio</Link><Link className="button button-outline" href="/services">View services</Link></div></div></div></section>

      <section className="reviews-home"><div className="section-wrap section-block"><PageIntro level={2} eyebrow="Kind words, lasting memories" title="The feeling is part of the finish">Every look starts with listening: to your skin, your style, and the moments you want to remember.</PageIntro><ReviewGrid/><div className="section-link"><Link className="text-link" href="/studio">More studio stories and reviews <span aria-hidden="true">↗</span></Link></div></div></section>
      <section className="final-cta section-wrap"><p className="eyebrow">Your date, your look</p><h2>Let’s make your wedding morning feel like you.</h2><Link className="button button-primary" href="/services#inquiry-desk">Start a conversation <span aria-hidden="true">↗</span></Link></section>
    </main>
  </>;
}
