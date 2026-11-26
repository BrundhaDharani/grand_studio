// src/data/pricing.ts
// Edit prices and features ONLY here. The pricing section reads this file.

export type Plan = {
  name: string;
  price: string;
  cta: string;
  features: string[];
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Basic",
    price: "\u20B940,000",
    cta: "Choose Basic \u2192",
    features: [
      "Traditional Photographer",
      "Videographer (Full HD)",
      "Candid Photography",
      "Edited Photos",
      "Soft Copy (20 Photos)",
      "Wedding Album (30 Sheets)",
    ],
  },
  {
    name: "Premium",
    price: "\u20B965,000",
    cta: "Choose Premium \u2192",
    popular: true,
    features: [
      "1 Photographer + 1 Videographer",
      "Candid Photography",
      "Cinematic Highlight (3 \u2013 5 Min)",
      "Full HD Video",
      "Soft Copy (All Photos & Videos)",
      "Magazine Album (20 Sheets)",
      "Wedding Album (30 Sheets)",
      "12 \u00D7 12 Photo Frame (2 Nos)",
    ],
  },
  {
    name: "Elite",
    price: "\u20B91,15,000",
    cta: "Choose Elite \u2192",
    features: [
      "2 Photographers + 2 Videographers",
      "Candid Photography & Video",
      "Drone Coverage",
      "Cinematic Highlight (10 \u2013 15 Min)",
      "Cinematic Pre-Wedding Shoot (Photos & Video)",
      "Premium Wedding Album (40 Sheets)",
      "Premium Magazine Album (40 Sheets)",
      "LED TV Presentation",
      "All Raw Files (Photos & Videos)",
    ],
  },
];