import { MailIcon, PhoneIcon, PinIcon, type IconType } from "@/components/common/icons";

export const STUDIO = "Ponvizha Grand Studio";
export const WHATSAPP = "916382202582"; // country code + number, no + or spaces
export const PHONE_SHOW = "+91 63822 02582";
export const PHONE_LINK = "tel:+916382202582";
export const EMAIL = "ponvizhagrandstudio@gmail.com";
export const ADDRESS_1 = "4/95 South Street, Vazhaithottam,";
export const ADDRESS_2 = "Thisyenvelai, Tirunelveli - 627 657";
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${ADDRESS_1} ${ADDRESS_2}`
)}`;
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  `Hello ${STUDIO}, I would like to enquire.`
)}`;

export type ContactInfoItem = {
  label: string;
  lines: string[];
  href: string;
  Icon: IconType;
  external?: boolean;
};

export const contactInfo: ContactInfoItem[] = [
  { label: "Call Us", lines: [PHONE_SHOW], href: PHONE_LINK, Icon: PhoneIcon },
  { label: "Email Us", lines: [EMAIL], href: `mailto:${EMAIL}`, Icon: MailIcon },
  { label: "Visit Us", lines: [ADDRESS_1, ADDRESS_2], href: MAP_LINK, Icon: PinIcon, external: true },
];