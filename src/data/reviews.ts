export type Review = {
  name: string; // client name
  text: string; // the review
  type: string; // e.g. "Wedding", "Pre-wedding"
  url?: string; // link to the Google review (optional)
};

// Fill this only with your real rating, e.g. "Rated 4.9 from 120+ Google reviews".
// Leave "" to hide the line.
export const REVIEWS_SUMMARY = "";

export const REVIEWS: Review[] = [
  {
    name: "Client Name 1",
    text: "Replace this with your client's real review. Copy it from your Google reviews.",
    type: "Wedding",
    url: "",
  },
  {
    name: "Client Name 2",
    text: "Replace this with your client's real review. Copy it from your Google reviews.",
    type: "Pre-wedding",
    url: "",
  },
  {
    name: "Client Name 3",
    text: "Replace this with your client's real review. Copy it from your Google reviews.",
    type: "Photoshoot",
    url: "",
  },
];