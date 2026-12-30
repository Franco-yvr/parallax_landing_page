// Public, client-side configuration. Values come from NEXT_PUBLIC_* env vars
// (see .env.production / .env.example) and are inlined at build time.
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL;

export const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};
