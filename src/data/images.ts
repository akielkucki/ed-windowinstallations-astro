/**
 * Stock photo assignments. Files live in src/assets/photos and are resolved
 * by the <Photo> component. Keeping the mapping here means swapping imagery
 * is a one-line change with no component edits.
 */

export const heroPhotos = {
  main: "u08.jpg",
  back: "u03.jpg",
  arch: "u14.jpg",
};

export const aboutPhotos = {
  main: "u06.jpg",
  inset: "u12.jpg",
};

export const contactPhoto = "u04.jpg";

export const showcasePhotos: { label: string; img: string }[] = [
  { label: "Casement", img: "u01.jpg" },
  { label: "Double-hung", img: "u02.jpg" },
  { label: "Picture", img: "u10.jpg" },
  { label: "Arched", img: "u14.jpg" },
  { label: "Sliding doors", img: "u09.jpg" },
  { label: "Storefront", img: "u07.jpg" },
];

export const servicePhoto: Record<string, string> = {
  "window-replacement": "u01.jpg",
  "new-construction-windows": "u11.jpg",
  "energy-efficient-windows": "u05.jpg",
  "custom-specialty-windows": "u13.jpg",
  "patio-sliding-doors": "u09.jpg",
  "commercial-glazing": "u07.jpg",
};

export const projectPhoto: Record<string, string> = {
  "La Jolla Glass House": "u08.jpg",
  "Hillcrest Bungalow": "u14.jpg",
  "North Park Loft": "u09.jpg",
  "Encinitas Beach Cottage": "u05.jpg",
  "Gaslamp Storefront": "u07.jpg",
  "Del Mar Bay Window": "u03.jpg",
  "Coronado Craftsman": "u11.jpg",
  "Mission Hills Picture Wall": "u10.jpg",
};

// Safe fallback if a key is ever missing.
export const fallbackPhoto = "u02.jpg";
