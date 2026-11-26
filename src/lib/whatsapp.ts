// lib/whatsapp.ts  (poster-la irukkura number)
const PHONE = "9163822 02582";

export const whatsappLink = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;