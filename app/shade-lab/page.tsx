import type { Metadata } from "next";
import { PageIntro } from "../components/site-chrome";
import { ShadeCustomizer } from "../components/portfolio-interactions";

export const metadata: Metadata = {
  title: "3D Bridal Makeup Shade Lab | Anjali Sain",
  alternates: { canonical: "/shade-lab" },
  description: "Customize your bridal makeup shades with Anjali Sain’s interactive shade lab. Bridal makeup trials available in Bharatpur, Gurugram, and Delhi NCR.",
  openGraph: { title: "3D Bridal Makeup Shade Lab | Anjali Sain", description: "Explore a personalized bridal makeup formula with the Anjali Sain Shade Lab.", type: "website", locale: "en_IN" },
};

export default function ShadeLabPage() {
  return <main className="section-wrap section-block shade-page"><PageIntro eyebrow="Interactive 3D shade customizer" title="Bridal & soft glam shade lab">Blend undertone, lip-and-cheek pigment, lid shimmer, and venue lighting, then bring your custom formula to a studio consultation.</PageIntro><ShadeCustomizer/><p className="shade-caption">Your preview is a starting point for a personal trial. Final shades are matched in person to your skin and event lighting.</p></main>;
}
