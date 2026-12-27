import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../components/site-chrome";
import { LookbookGrid } from "../components/portfolio-interactions";

export const metadata: Metadata = {
  title: "Bridal Makeup Lookbook & Reels | Anjali Sain",
  alternates: { canonical: "/lookbook" },
  description: "Browse bridal makeup, soft glam, sangeet, reception, and dewy daytime looks by Anjali Sain, serving Bharatpur, Gurugram, and Delhi NCR.",
  openGraph: { title: "Bridal Makeup Lookbook & Reels | Anjali Sain", description: "Explore signature bridal and soft glam makeup looks by Anjali Sain.", type: "website", locale: "en_IN" },
};

export default function LookbookPage() {
  return <main><section className="page-hero"><div className="section-wrap"><PageIntro eyebrow="Curated portfolio · 3D motion reels" title="Lookbook & interactive 3D reels">Explore the details behind each look, from skin luminosity and pigment depth to the finish that carries through every celebration.</PageIntro></div></section><section className="section-wrap section-block lookbook-page"><LookbookGrid/><p className="lookbook-endnote">Have a look in mind? <Link className="text-link" href="/services#inquiry-desk">Plan a trial with Anjali <span aria-hidden="true">↗</span></Link></p></section></main>;
}
