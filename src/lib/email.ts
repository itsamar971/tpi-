/**
 * Enquiry delivery through EmailJS (https://www.emailjs.com), straight from the browser.
 * Set the three VITE_EMAILJS_* values in .env.local (see .env.example). The public key is
 * meant to be public; restrict it to your domain in the EmailJS dashboard (Account → Security).
 * While any value is missing, the form stays in demo mode and sends nothing.
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const emailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

/** Names here must match the {{variables}} in the EmailJS template. */
export type EnquiryParams = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  page: string;
  sent_at: string;
};

export async function sendEnquiry(params: EnquiryParams) {
  if (!emailConfigured) throw new Error('EmailJS is not configured');
  // Loaded only when someone actually sends, so it never weighs on page load.
  const { default: emailjs } = await import('@emailjs/browser');
  return emailjs.send(SERVICE_ID!, TEMPLATE_ID!, { ...params, title: params.service, time: params.sent_at, reply_to: params.email }, {
    publicKey: PUBLIC_KEY!,
    // One send per browser every 10 s: stops double clicks and simple flooding.
    limitRate: { id: 'vinspeq-enquiry', throttle: 10_000 },
  });
}
