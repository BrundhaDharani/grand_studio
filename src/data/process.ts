export type Step = {
  title: string;
  text: string;
  icon: "chat" | "calendar" | "clipboard" | "camera";
};

// Edit these to match how your studio really works.
// Add reply time, advance amount or delivery days only if they are true for you.
export const HOW_IT_WORKS = {
  kicker: "HOW IT WORKS",
  heading: "From your first message to your final album",
  subtitle: "One team looks after every step of your wedding story.",
  steps: [
    {
      title: "1. Enquire",
      text: "Send us an enquiry on the Contact page or message us on WhatsApp. We will get back to you soon.",
      icon: "chat",
    },
    {
      title: "2. Free consultation",
      text: "A call or a studio visit to understand your story, your events and the look you love.",
      icon: "calendar",
    },
    {
      title: "3. Your plan",
      text: "We plan the crew, the schedule and the package with you, and confirm your date.",
      icon: "clipboard",
    },
    {
      title: "4. We create and deliver",
      text: "We shoot, edit and deliver your photos, films and handcrafted album.",
      icon: "camera",
    },
  ] as Step[],
};