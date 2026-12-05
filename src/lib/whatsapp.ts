// lib/whatsapp.ts  (poster-la irukkura number)
const PHONE = "916382202582";

export const whatsappLink = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;