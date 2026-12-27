import type { Metadata } from "next";
import Link from "next/link";
import { images, PageIntro } from "../components/site-chrome";
import { ReviewGrid } from "../components/portfolio-interactions";

export const metadata: Metadata = {
  title: "Meet the Artist & Bridal Makeup Reviews | Anjali Sain",
  alternates: { canonical: "/studio" },
  description: "Meet Anjali Sain, a bridal makeup artist serving Bharatpur, Gurugram, and Delhi NCR. Read client stories from weddings and makeup trials.",
  openGraph: { title: "Studio & Testimonials | Anjali Sain Beauty", description: "Discover the artist and client stories behind bridal makeup in Bharatpur, Gurugram, and Delhi NCR.", type: "website", locale: "en_IN" },
};

export default function StudioPage() {
  return <main><section className="page-hero"><div className="section-wrap studio-intro"><div className="studio-portrait"><img src={images.artist} alt="Anjali Sain, bridal makeup artist" fetchPriority="high"/></div><div><PageIntro eyebrow="The artist & atelier" title="Skin-first bridal craft with editorial precision">Founded by Anjali Sain, the atelier pairs breathable skin prep with custom-blended pigments designed to stay luminous through long ceremonies and flash photography.</PageIntro><div className="studio-stats"><div><strong>140+</strong><span>Brides styled</span></div><div><strong>4.9 / 5</strong><span>Client rating</span></div><div><strong>14 hr</strong><span>Wear tested</span></div></div><div className="hero-actions"><Link className="button button-primary" href="/services#inquiry-desk">Request a consultation</Link><Link className="button button-outline" href="/lookbook">Browse the lookbook</Link></div></div></div></section><section className="section-wrap section-block"><PageIntro level={2} eyebrow="Client love" title="Bridal & editorial testimonials">Thoughtful artistry, an unhurried morning, and makeup that still feels like you.</PageIntro><ReviewGrid/></section><section className="studio-note"><div className="section-wrap"><p className="eyebrow">The atelier approach</p><h2>Every detail begins with your comfort.</h2><p>We take time to understand your skin, outfit, jewelry, and event schedule, then shape a look that photographs beautifully and feels comfortable to wear.</p></div></section></main>;
}
