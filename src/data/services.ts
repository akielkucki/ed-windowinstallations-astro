export type Pane = {
  from: string;
  via: string;
  to: string;
  cols: number;
  rows: number;
  arch?: boolean;
};

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  icon: "replace" | "frame" | "energy" | "custom" | "door" | "commercial";
  intro: string;
  body: string[];
  features: string[];
  stat: { value: string; label: string };
  pane: Pane;
};

export const services: Service[] = [
  {
    slug: "window-replacement",
    title: "Window Replacement",
    tagline: "Out with the drafty, in with the daylight.",
    summary:
      "Insert and full-frame replacements that drop into your existing openings with airtight, weather-sealed precision.",
    icon: "replace",
    intro:
      "Tired windows leak air, fog between the panes, and fight you every time you open them. We swap them for crisp, modern units — measured, fitted, and sealed in a single clean visit.",
    body: [
      "Our crews specialize in both insert (pocket) replacements that preserve your existing trim, and full-frame replacements when the surrounding structure needs attention. Either way, every opening is laser-measured before a single pane is ordered.",
      "We finish with backer rod, low-expansion foam, and a continuous weather seal — so the draft you used to feel disappears the day we leave.",
    ],
    features: [
      "Insert & full-frame methods",
      "Laser-measured custom sizing",
      "Old units hauled away & recycled",
      "Interior & exterior trim restored",
      "Lifetime workmanship warranty",
    ],
    stat: { value: "1 day", label: "Typical whole-home turnaround" },
    pane: { from: "#cfe3ee", via: "#9bc3d8", to: "#5e90ad", cols: 2, rows: 2 },
  },
  {
    slug: "new-construction-windows",
    title: "New Construction Windows",
    tagline: "Designed into the wall, not just dropped in.",
    summary:
      "Nail-fin windows integrated with framing, flashing, and house wrap for new builds and full additions.",
    icon: "frame",
    intro:
      "When the wall is still open, the window becomes part of the architecture. We coordinate with your builder to set, flash, and weatherproof nail-fin units the right way the first time.",
    body: [
      "From rough-opening review to flashing tape sequencing and house-wrap integration, we follow a moisture-management detail that protects the framing behind your walls for decades.",
      "Picture walls, corner glazing, clerestory bands — if it's drawn, we can install it square, plumb, and water-tight.",
    ],
    features: [
      "Builder & architect coordination",
      "Nail-fin & block-frame systems",
      "Proper flashing & WRB integration",
      "Corner and clerestory glazing",
      "Rough-opening QA before install",
    ],
    stat: { value: "100%", label: "Flashing-detail inspection pass rate" },
    pane: { from: "#e6dcc6", via: "#cdbf9e", to: "#9a8a63", cols: 3, rows: 2 },
  },
  {
    slug: "energy-efficient-windows",
    title: "Energy-Efficient Windows",
    tagline: "Lower bills, quieter rooms, even temperatures.",
    summary:
      "Triple-pane, low-E, argon-filled glazing engineered to cut heat transfer and outside noise.",
    icon: "energy",
    intro:
      "A great window is a thermal barrier you can see through. We spec low-E coatings, argon or krypton fills, and warm-edge spacers tuned to the San Diego climate.",
    body: [
      "We model your home's orientation and shading to recommend the right glass package — keeping summer heat out of west-facing rooms while letting winter light in.",
      "The result is a quieter, more even home and an energy bill that stops climbing every August.",
    ],
    features: [
      "Double & triple-pane assemblies",
      "Low-E solar-control coatings",
      "Argon / krypton gas fills",
      "Warm-edge insulating spacers",
      "ENERGY STAR® rated units",
    ],
    stat: { value: "Up to 30%", label: "Reduction in cooling load" },
    pane: { from: "#d8efe0", via: "#a9d6c0", to: "#6fa98c", cols: 1, rows: 3 },
  },
  {
    slug: "custom-specialty-windows",
    title: "Custom & Specialty Windows",
    tagline: "The shapes that make a house unmistakable.",
    summary:
      "Bay, bow, arched, and picture windows fabricated to your exact opening and design intent.",
    icon: "custom",
    intro:
      "Some openings deserve a statement. Bay and bow projections, soaring arches, geometric transoms — we fabricate and install the windows that give a façade its signature.",
    body: [
      "Each specialty unit is built to a custom template and supported correctly — including roofed and insulated bay assemblies that carry their own seat board and structure.",
      "We sweat the sightlines so mullions align, arches strike true, and every angle reads intentional from the curb.",
    ],
    features: [
      "Bay, bow & garden projections",
      "Arched & radius-top units",
      "Geometric & transom glazing",
      "Custom grille & muntin patterns",
      "Hardwood & clad interior options",
    ],
    stat: { value: "1/16\"", label: "Template tolerance we hold to" },
    pane: { from: "#f0e1ec", via: "#cdb6d6", to: "#8f6ea0", cols: 3, rows: 2, arch: true },
  },
  {
    slug: "patio-sliding-doors",
    title: "Patio & Sliding Doors",
    tagline: "Open the wall, not just a door.",
    summary:
      "Sliding, French, and multi-panel glass doors that connect your living space to the outdoors.",
    icon: "door",
    intro:
      "A great door blurs the line between inside and out. We install smooth-gliding sliders, classic French doors, and wide multi-panel systems that fold the whole wall away.",
    body: [
      "Precision-leveled sills and adjusted rollers mean panels that glide with one finger — and stay that way. Multi-point locks and laminated glass keep things secure and quiet.",
      "Screen integration, flush sills, and matching hardware finishes round out a system that feels effortless every day.",
    ],
    features: [
      "Sliding & multi-slide panel walls",
      "Hinged French & atrium doors",
      "Flush ADA-friendly sills",
      "Multi-point security locking",
      "Integrated retractable screens",
    ],
    stat: { value: "1 finger", label: "Effort to glide a tuned panel" },
    pane: { from: "#d6e6ee", via: "#a6c6d6", to: "#6b95ac", cols: 4, rows: 1 },
  },
  {
    slug: "commercial-glazing",
    title: "Commercial Glazing",
    tagline: "Storefronts and curtain wall, on schedule.",
    summary:
      "Aluminum storefronts, entrance systems, and curtain-wall glazing for retail and office spaces.",
    icon: "commercial",
    intro:
      "Commercial work runs on schedule and tolerance. We install aluminum storefront framing, entrance systems, and curtain wall that meet spec, code, and your opening date.",
    body: [
      "From tenant improvements to ground-up retail, we coordinate with GCs and inspectors, sequence glazing around other trades, and document every detail for sign-off.",
      "Tempered, laminated, and insulated commercial glass — set plumb and sealed to keep the conditioned air where it belongs.",
    ],
    features: [
      "Aluminum storefront systems",
      "Curtain-wall glazing",
      "Commercial entrance & doors",
      "Tempered & laminated safety glass",
      "GC scheduling & inspection support",
    ],
    stat: { value: "On time", label: "Sequenced to your build schedule" },
    pane: { from: "#cdd8df", via: "#9fb1bd", to: "#5f7480", cols: 4, rows: 3 },
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
