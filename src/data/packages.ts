export type PackageItem = {
  name: string;
  price: string;
  popular?: boolean;
  features: string[];
};

export type AddOn = { name: string; price: string };

export const WHATSAPP_NUMBER = "9163822 02582";

export const PACKAGES_INTRO = {
  kicker: "WEDDING PHOTOGRAPHY",
  heading: "Packages",
  tagline: "Capturing Your Big Day With Timeless Stories",
};

// Prices and features from your packages poster. Edit here if anything changes.
export const PACKAGES: PackageItem[] = [
  {
    name: "Basic",
    price: "₹40,000",
    features: [
      "Traditional Photographer",
      "Videographer (Full HD)",
      "Candid Photography",
      "Edited Photos",
      "Soft Copy (All Photos)",
      "Wedding Album (30 Sheets)",
    ],
  },
  {
    name: "Premium",
    price: "₹65,000",
    popular: true,
    features: [
      "1 Photographer + 1 Videographer",
      "Candid Photography",
      "Cinematic Highlight (3 – 5 Min)",
      "Full HD Video",
      "Soft Copy (All Photos & Videos)",
      "Magazine Album (10 Sheets)",
      "Wedding Album (30 Sheets)",
      "10 × 12 Photo Frame (2 Nos)",
    ],
  },
  {
    name: "Elite",
    price: "₹1,15,000",
    features: [
      "2 Photographers + 2 Videographers",
      "Candid Photography & Video",
      "Drone Coverage",
      "Cinematic Film (10 – 15 Min)",
      "Cinematic Set Up",
      "Pre-Wedding Shoot (Photo + Video)",
      "Premium Wedding Album (40 Sheets)",
      "Premium Reception Album (40 Sheets)",
      "Wedding Magazine (1 Nos)",
      "Pre-Wedding Magazine (1 Nos)",
      "LED TV Presentation",
      "All Raw Files (Photos & Videos)",
    ],
  },
];

export const ADD_ONS: AddOn[] = [
  { name: "Pre-Wedding Shoot", price: "₹15,000+" },
  { name: "Drone Coverage", price: "₹10,000+" },
  { name: "Cinematic Teaser (1 – 2 Min)", price: "₹5,000+" },
  { name: "Cinematic Film (5 – 10 Min)", price: "₹15,000+" },
  { name: "Extra Album (10 Sheets)", price: "₹7,000+" },
  { name: "Photo Frame (10 × 12)", price: "₹2,500+" },
  { name: "LED Wall Display", price: "₹2,500+" },
  { name: "Live Streaming", price: "₹3,000+" },
  { name: "Insta360 Video", price: "₹10,000+" },
  { name: "Makeup & Styling", price: "On Request" },
];