import type { Pane } from "./services";

export type Project = {
  title: string;
  category: string;
  location: string;
  year: string;
  blurb: string;
  pane: Pane;
  span?: "wide" | "tall";
};

export const projects: Project[] = [
  {
    title: "La Jolla Glass House",
    category: "Full-Home Replacement",
    location: "La Jolla",
    year: "2025",
    blurb:
      "Thirty-two units swapped for slim-profile aluminum-clad windows that framed the ocean without a visible seam.",
    pane: { from: "#cfe3ee", via: "#8fbdd6", to: "#4f819e", cols: 4, rows: 3 },
    span: "wide",
  },
  {
    title: "Hillcrest Bungalow",
    category: "Custom Arched Units",
    location: "Hillcrest",
    year: "2024",
    blurb: "Radius-top windows restored a 1920s façade to its original silhouette.",
    pane: { from: "#f0e1ec", via: "#cdb6d6", to: "#8f6ea0", cols: 2, rows: 2, arch: true },
    span: "tall",
  },
  {
    title: "North Park Loft",
    category: "Multi-Slide Door Wall",
    location: "North Park",
    year: "2025",
    blurb: "A four-panel slider folds the living room open to the courtyard.",
    pane: { from: "#d6e6ee", via: "#a6c6d6", to: "#6b95ac", cols: 4, rows: 1 },
  },
  {
    title: "Encinitas Beach Cottage",
    category: "Energy-Efficient Retrofit",
    location: "Encinitas",
    year: "2024",
    blurb: "Triple-pane low-E glass dropped cooling costs through a hot west exposure.",
    pane: { from: "#d8efe0", via: "#a9d6c0", to: "#6fa98c", cols: 2, rows: 3 },
  },
  {
    title: "Gaslamp Storefront",
    category: "Commercial Glazing",
    location: "Downtown",
    year: "2025",
    blurb: "Aluminum storefront and entrance system delivered on the GC's schedule.",
    pane: { from: "#cdd8df", via: "#9fb1bd", to: "#5f7480", cols: 4, rows: 2 },
    span: "wide",
  },
  {
    title: "Del Mar Bay Window",
    category: "Bay Projection",
    location: "Del Mar",
    year: "2024",
    blurb: "A roofed, insulated bay added a sunlit reading nook to the front room.",
    pane: { from: "#e6dcc6", via: "#cdbf9e", to: "#9a8a63", cols: 3, rows: 2 },
  },
  {
    title: "Coronado Craftsman",
    category: "New Construction",
    location: "Coronado",
    year: "2025",
    blurb: "Nail-fin units flashed and integrated into a ground-up build.",
    pane: { from: "#dCE3d3", via: "#b6c29a", to: "#7f8c54", cols: 2, rows: 2 },
  },
  {
    title: "Mission Hills Picture Wall",
    category: "Picture & Transom",
    location: "Mission Hills",
    year: "2024",
    blurb: "A fixed picture wall with clerestory transoms framing the canyon view.",
    pane: { from: "#d6e2ee", via: "#a8bcd6", to: "#6a82a8", cols: 3, rows: 3 },
  },
];
