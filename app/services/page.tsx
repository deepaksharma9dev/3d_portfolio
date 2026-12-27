import type { Metadata } from "next";
import { PageIntro } from "../components/site-chrome";
import { BookingDesk } from "../components/portfolio-interactions";

export const metadata: Metadata = {
  title: "Bridal Makeup Artist in Bharatpur, Gurugram & Delhi NCR | Anjali Sain",
  alternates: { canonical: "/services" },
  description: "Anjali Sain is a bridal makeup artist serving Bharatpur, Gurugram, and Delhi NCR. Explore bridal makeup, soft glam, sangeet, and makeup trial services.",
  openGraph: { title: "Bridal Makeup Services | Bharatpur, Gurugram & Delhi NCR", description: "Plan bridal makeup or a makeup trial with Anjali Sain in Bharatpur, Gurugram, and Delhi NCR.", type: "website", locale: "en_IN" },
};

const packages = [
  { title: "Bridal Atelier", label: "Wedding day", copy: "A considered bridal look with skin preparation, custom complexion, and finishing details for your ceremony and portraits." },
  { title: "Sangeet & Cocktail", label: "Celebration glam", copy: "Expressive eye detail, polished skin, and a long-wear finish made for evening light and a full dance floor." },
  { title: "Editorial & Trial", label: "Personal session", copy: "A collaborative makeup trial or editorial look to explore your palette, comfort, and camera-ready finish." },
];

export default function ServicesPage() {
  return <main><section className="page-hero"><div className="section-wrap"><PageIntro eyebrow="Services · Bharatpur, Gurugram & Delhi NCR" title="Bridal makeup for the moments around your wedding">From a first trial to the final touch before portraits, every service starts with your preferences and the way you want to feel.</PageIntro></div></section><section className="section-wrap section-block"><div className="service-grid">{packages.map((pkg) => <article className="service-card" key={pkg.title}><p className="eyebrow">{pkg.label}</p><h2>{pkg.title}</h2><p>{pkg.copy}</p><a className="text-link" href="#inquiry-desk">Ask about this service <span aria-hidden="true">↗</span></a></article>)}</div><p className="service-note">Anjali Sain is a bridal makeup artist available for wedding bookings and makeup trials in Bharatpur, Gurugram, and across Delhi NCR. Share your wedding date and venue to ask about availability.</p></section><section className="booking-section"><div className="section-wrap section-block"><PageIntro eyebrow="Inquiry desk" title="Booking & consultation">Tell us a little about your event and we’ll have the details needed to start a conversation.</PageIntro><BookingDesk/></div></section></main>;
}
