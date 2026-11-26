import ServiceCard, { Service } from "./ServiceCard";

const videos = [

  "/videos/wedding/wedding-1.mp4",
  "/videos/about/about-3.mp4",
  "/videos/wedding/wedding-2.mp4",
  "/videos/wedding/wedding-4.mp4",
  "/videos/about/about-1.mp4",
];


const services: Service[] = [
  { id: "wedding-photography", title: "Wedding Photography", text: "Every ritual, every smile and every emotion of your big day, captured with care and delivered as timeless memories.", from: "Packages from ₹40,000" },
  { id: "candid-photography", title: "Candid Photography", text: "Unposed, natural moments of the couple and the family that tell the real story of your wedding.", from: "Included in all packages" },
  { id: "traditional-photography", title: "Traditional Photography", text: "Classic family portraits and ceremony coverage, so every important relative and rite is recorded.", from: "Included in all packages" },
  { id: "pre-wedding-shoot", title: "Pre-Wedding Shoot", text: "A relaxed photo and video shoot at beautiful locations before the wedding, styled to your taste.", from: "Add-on from ₹15,000" },
  { id: "albums", title: "Albums & Magazines", text: "Premium wedding albums, magazine albums and photo frames designed and printed to last for generations.", from: "Extra album from ₹7,000" },
  { id: "cinematic-film", title: "Cinematic Wedding Film", text: "A 5 to 15 minute film with cinematic grading and music that feels like a movie of your own story.", from: "Add-on from ₹15,000" },
  { id: "cinematic-teaser", title: "Cinematic Teaser", text: "A short 1 to 2 minute teaser, perfect for sharing on Instagram and WhatsApp right after the wedding.", from: "Add-on from ₹5,000" },
  { id: "drone-coverage", title: "Drone Coverage", text: "Stunning aerial shots of the venue, the procession and the celebration from above.", from: "Add-on from ₹10,000" },
  { id: "live-streaming", title: "Live Streaming", text: "Let relatives who cannot travel watch your wedding live, wherever they are in the world.", from: "Add-on from ₹3,000" },
  { id: "insta360", title: "Insta360 Video", text: "Immersive 360° video that lets you relive the moment from every angle.", from: "Add-on from ₹10,000" },
];

export default function ServiceList() {
  return (
   <section className="w-full bg-[#fffaf0]">
      {services.map((s, i) => (
        <ServiceCard
  key={s.id}
  service={s}
  index={i}
  video={s.video ?? videos[i % videos.length]}
/>
        
      ))}
    </section>
  );
}