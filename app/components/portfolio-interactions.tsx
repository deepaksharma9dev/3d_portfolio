"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { images } from "./site-chrome";

const looks = [
  { title: "Rosewater Dew & Gold", category: "bridal", label: "Bridal Signature", image: images.hero, copy: "Luminous pearl prep, warm champagne lid shimmer, and satin rose-mulberry lip.", duration: "0:28" },
  { title: "Cashmere Rose", category: "soft-glam", label: "Soft Glam", image: images.cashmere, copy: "Cloud-soft blush draping with micro-fine peach highlight for engagement portraits.", duration: "0:22" },
  { title: "Burnished Bronze", category: "sangeet", label: "Sangeet Night", image: images.bronze, copy: "Warm sun-sculpted cheekbones and gilded bronze eyes built for chandelier light.", duration: "0:31" },
  { title: "Mulberry Velvet", category: "bridal", label: "Reception", image: images.velvet, copy: "Editorial evening structure paired with deep berry pigment and soft-focus skin.", duration: "0:26" },
  { title: "Sunlit Petal Dew", category: "haldi", label: "Haldi & Day", image: images.sunlit, copy: "Fresh, humidity-ready skin with apricot cream cheek and sheer gloss.", duration: "0:19" },
];

const categories = [["all", "All Looks"], ["bridal", "Bridal"], ["soft-glam", "Soft Glam"], ["sangeet", "Sangeet"], ["haldi", "Haldi & Dewy"]];

export function LookbookGrid({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<(typeof looks)[number] | null>(null);
  const visibleLooks = looks.filter((look) => filter === "all" || look.category === filter);
  return <>
    {!compact && <div className="filter-row" role="tablist" aria-label="Filter makeup looks">
      {categories.map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`filter-pill ${filter === value ? "is-active" : ""}`} onClick={() => setFilter(value)}>{label}</button>)}
    </div>}
    <div className="look-grid">
      {visibleLooks.map((look) => <article className="look-card" key={look.title}>
        <div className="look-image"><img src={look.image} alt={`${look.title} makeup look by Anjali Sain`} loading="lazy"/><span className="look-tag">{look.label}</span><button className="reel-button" onClick={() => setActive(look)} aria-label={`Preview ${look.title} reel`}>▶ <span>3D Reel · {look.duration}</span></button></div>
        <div className="look-copy"><h2>{look.title}</h2><p>{look.copy}</p></div>
      </article>)}
      {!compact && <article className="look-cta"><p className="eyebrow">Custom formula</p><h2>Mix your bridal shade in 3D</h2><p>Try lip, cheek, and lid combinations for your undertone before your trial.</p><Link className="button button-primary" href="/shade-lab">Open Shade Lab <span aria-hidden="true">↗</span></Link></article>}
    </div>
    {active && <div className="dialog-backdrop" role="presentation" onClick={() => setActive(null)}><section className="reel-dialog" role="dialog" aria-modal="true" aria-labelledby="reel-title" onClick={(event) => event.stopPropagation()}><button className="dialog-close" onClick={() => setActive(null)} aria-label="Close preview">×</button><img src={active.image} alt=""/><p className="eyebrow">3D motion reel · {active.duration}</p><h2 id="reel-title">{active.title}</h2><p>{active.copy}</p><Link className="button button-primary" href="/services#inquiry-desk" onClick={() => setActive(null)}>Book this look</Link></section></div>}
  </>;
}

const reviews = [
  { cat: "bridal", type: "Bridal Atelier", quote: "My skin looked like real silk from the morning pheras through midnight portraits. Zero flashback, zero heaviness, just the softest rosewater glow.", name: "Meera Kapoor", detail: "Udaipur Palace Wedding · Rosewater Dew" },
  { cat: "sangeet", type: "Sangeet & Cocktail", quote: "The Shade Lab trial made choosing my bronze lid and mulberry lip effortless. Everything stayed in place after two hours of dancing.", name: "Rhea Malhotra", detail: "Sangeet Celebration · Burnished Bronze" },
  { cat: "editorial", type: "Editorial & Trial", quote: "Anjali tailored a fragrance-free base for my sensitive skin that photographed beautifully. Her calm energy made the whole morning easy.", name: "Tara Deshmukh", detail: "Engagement Shoot · Cashmere Rose" },
];

export function ReviewGrid() {
  const [filter, setFilter] = useState("all");
  const filters = [["all", "All Reviews"], ["bridal", "Bridal"], ["sangeet", "Sangeet"], ["editorial", "Editorial"]];
  return <>
    <div className="filter-row" role="tablist" aria-label="Filter client reviews">{filters.map(([value, label]) => <button key={value} role="tab" aria-selected={filter === value} className={`filter-pill ${filter === value ? "is-active" : ""}`} onClick={() => setFilter(value)}>{label}</button>)}</div>
    <div className="review-grid">{reviews.filter((review) => filter === "all" || review.cat === filter).map((review) => <article className="review-card" key={review.name}><div className="review-top"><span>{review.type}</span><span aria-label="5 out of 5 stars">★★★★★</span></div><blockquote>“{review.quote}”</blockquote><div className="review-by"><strong>{review.name}</strong><span>{review.detail}</span></div></article>)}</div>
  </>;
}

const undertones = ["Warm Olive", "Neutral Ivory", "Golden Honey", "Rich Espresso"];
const undertoneImages: Record<string, string> = {
  "Warm Olive": images.hero,
  "Neutral Ivory": images.cashmere,
  "Golden Honey": images.bronze,
  "Rich Espresso": images.velvet,
};
const lips = [{ name: "Mulberry Velvet", color: "#54206e" }, { name: "Silk Peach", color: "#d88a68" }, { name: "Rosewood Petal", color: "#ad7189" }, { name: "Burnished Terracotta", color: "#a54d31" }];
const lids = [{ name: "Champagne Silk", color: "#e2bd72" }, { name: "Antique Bronze", color: "#99704e" }, { name: "Rose Pearl", color: "#d9aab8" }];
const lights = ["Golden Hour", "Studio Flash", "Candlelight"];

export function ShadeCustomizer() {
  const [undertone, setUndertone] = useState(undertones[0]);
  const [lip, setLip] = useState(lips[0]);
  const [lid, setLid] = useState(lids[0]);
  const [light, setLight] = useState(lights[0]);
  const [saved, setSaved] = useState(false);
  const formula = `${lip.name} + ${lid.name}`;
  const button = (label: string, active: boolean, onClick: () => void) => <button key={label} type="button" aria-pressed={active} className={`choice-pill ${active ? "is-active" : ""}`} onClick={onClick}>{label}</button>;
  return <div className="shade-layout">
    <div className="shade-preview"><div className="shade-photo"><img src={undertoneImages[undertone]} alt={`${undertone} bridal makeup preview`}/><div className="shade-glaze" style={{ backgroundColor: lip.color, opacity: 0.14 }}/><span className="light-badge">✦ {light === "Golden Hour" ? "Golden Hour Light" : light}</span><div className="formula-badge"><div className="swatches"><i style={{ background: lip.color }}/><i style={{ background: "#d49a78" }}/><i style={{ background: lid.color }}/></div><div><strong>{formula}</strong><span>{undertone}</span></div></div></div></div>
    <div className="shade-controls">
      <fieldset><legend>1. Skin undertone</legend><div className="choice-row">{undertones.map((value) => button(value, value === undertone, () => { setUndertone(value); setSaved(false); }))}</div></fieldset>
      <fieldset><legend>2. Lip &amp; cheek pigment</legend><div className="pigment-grid">{lips.map((value) => <button type="button" aria-pressed={value.name === lip.name} key={value.name} className={`pigment-option ${value.name === lip.name ? "is-active" : ""}`} onClick={() => { setLip(value); setSaved(false); }}><i style={{ backgroundColor: value.color }}/>{value.name}</button>)}</div></fieldset>
      <fieldset><legend>3. Lid shimmer</legend><div className="choice-row">{lids.map((value) => button(value.name, value.name === lid.name, () => { setLid(value); setSaved(false); }))}</div></fieldset>
      <fieldset><legend>4. Venue lighting &amp; 3D angle</legend><div className="choice-row">{lights.map((value) => button(value, value === light, () => setLight(value)))}</div></fieldset>
      <div className="shade-submit"><p role="status">{saved ? `Saved: ${formula} · ${undertone} · ${light}` : "Adjust the shades, then save your formula to your trial brief."}</p><Link className="button button-primary" href={`/services?formula=${encodeURIComponent(formula)}&undertone=${encodeURIComponent(undertone)}`} onClick={() => setSaved(true)}>Send formula to booking</Link></div>
    </div>
  </div>;
}

export function BookingDesk() {
  const [kind, setKind] = useState<"booking" | "consultation">("booking");
  const [sent, setSent] = useState(false);
  const [notes, setNotes] = useState("");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const formula = params.get("formula");
    const undertone = params.get("undertone");
    if (formula) setNotes(`Shade Lab formula: ${formula}${undertone ? ` · ${undertone}` : ""}`);
  }, []);
  return <div className="booking-panel" id="inquiry-desk">
    <div className="booking-heading"><div><p className="eyebrow">Let’s plan your look</p><h2>Booking &amp; consultation</h2><p>Share your event details and preferred service. Anjali’s studio can follow up to discuss availability.</p></div><div className="desk-tabs" role="tablist" aria-label="Inquiry type"><button role="tab" aria-selected={kind === "booking"} className={kind === "booking" ? "is-active" : ""} onClick={() => { setKind("booking"); setSent(false); }}>Booking request</button><button role="tab" aria-selected={kind === "consultation"} className={kind === "consultation" ? "is-active" : ""} onClick={() => { setKind("consultation"); setSent(false); }}>Consultation</button></div></div>
    {sent ? <p className="form-status" role="status">Thanks for sharing your details. This portfolio form is ready for a booking service connection.</p> : <form className="booking-form" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <label>Your name<input name="name" autoComplete="name" required placeholder="e.g. Meera Kapoor"/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
      {kind === "booking" ? <><label>Event date<input name="date" type="date" required/></label><label>Service<select name="service" defaultValue="Bridal Atelier"><option>Bridal Atelier</option><option>Sangeet & Cocktail</option><option>Editorial & Trial</option></select></label></> : <><label>Skin undertone<select name="undertone"><option>Warm Olive</option><option>Neutral Ivory</option><option>Golden Honey</option><option>Rich Espresso</option></select></label><label>Preferred appointment<input name="appointment" type="date"/></label></>}
      <label className="form-wide">Event notes<textarea name="notes" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Venue, event details, outfit colors, or your preferred Shade Lab formula"/></label>
      <button className="button button-primary form-wide" type="submit">{kind === "booking" ? "Send booking request" : "Request consultation"}</button>
      <p className="form-note form-wide">Submitting shows a local confirmation. Connect a booking endpoint to receive inquiries.</p>
    </form>}
  </div>;
}
