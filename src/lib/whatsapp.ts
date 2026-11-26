// lib/whatsapp.ts  (poster-la irukkura number)
const PHONE = "916382202583";

export const whatsappLink = (message: string) =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;