// Contact page = Hero + Highlights + Form + Map (FindUs)

import type { Metadata } from "next";

// index.ts la irukkura 2 components
import { ContactForm, ContactHighlights } from "@/components/sections/contact";

// index.ts la illadha 2 components, so direct file path
import ContactHero from "@/components/sections/contact/ContactHero";
import FindUs from "@/components/sections/contact/FindUs";

// Browser tab title and SEO
export const metadata: Metadata = {
  title: "Contact | Ponvizha Grand Studio",
};

export default function ContactPage() {
  return (
    <main>
      {/* Top banner (Let's Capture Your Special Moments) */}
      <ContactHero />

      {/* Phone / email / address cards */}
       <ContactForm />

      {/* Enquiry form */}
            <ContactHighlights />

      {/* Map and address */}
      <FindUs />
    </main>
  );
}