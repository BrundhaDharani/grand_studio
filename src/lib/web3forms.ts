import type { ContactFormValues } from "@/lib/validations/contact";

type Result = { ok: boolean; message?: string };

export async function sendContactForm(
  values: ContactFormValues,
  studio: string
): Promise<Result> {
  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!key) {
    return {
      ok: false,
      message: "Email service is not set up yet. Please call or WhatsApp us.",
    };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: key,
        subject: `New enquiry from ${values.name} - ${studio}`,
        from_name: studio,
        name: values.name,
        phone: values.phone,
        email: values.email || undefined,
        message: values.message,
      }),
    });
    const data = await res.json();
    return data.success
      ? { ok: true }
      : { ok: false, message: data.message || "Something went wrong. Please try again." };
  } catch {
    return { ok: false, message: "Network error. Please check your internet and try again." };
  }
}