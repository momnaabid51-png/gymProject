import { Resend } from "resend";
import { formatPrice } from "./utils";

const apiKey = process.env.RESEND_API_KEY ?? "";
export const hasResendCredentials = Boolean(apiKey);

const resend = apiKey ? new Resend(apiKey) : null;

const ADMIN_EMAIL =
  process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "aliameen.us@gmail.com";
const FROM = "Sabna Gym <onboarding@resend.dev>";
const BRAND = "#6E38D5";

export type OrderEmailItem = {
  name: string;
  quantity: number;
  price: number;
};

export type OrderEmailData = {
  orderId: string;
  customerEmail: string;
  customerName: string;
  items: OrderEmailItem[];
  total: number;
  shippingAddress: string;
  paymentMethod: string;
};

function itemsTable(items: OrderEmailItem[]): string {
  return items
    .map(
      (i) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid #eee">${i.name} × ${i.quantity}</td><td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right">${formatPrice(
          i.price * i.quantity
        )}</td></tr>`
    )
    .join("");
}

function orderHtml(data: OrderEmailData, heading: string): string {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#2D2926">
    <div style="background:${BRAND};color:#fff;padding:24px;border-radius:8px 8px 0 0">
      <h1 style="margin:0;font-size:22px">Sabna Gym</h1>
    </div>
    <div style="border:1px solid #eee;border-top:none;padding:24px;border-radius:0 0 8px 8px">
      <h2 style="margin-top:0">${heading}</h2>
      <p>Order <strong>#${data.orderId}</strong></p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0">${itemsTable(
        data.items
      )}</table>
      <p style="text-align:right;font-size:18px"><strong>Total: ${formatPrice(
        data.total
      )}</strong></p>
      <p style="margin-top:24px"><strong>Payment:</strong> ${data.paymentMethod}</p>
      <p><strong>Ship to:</strong><br/>${data.shippingAddress}</p>
    </div>
  </div>`;
}

export type ContactEmailData = {
  name: string;
  email: string;
  message: string;
};

function contactHtml(data: ContactEmailData): string {
  return `
  <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#2D2926">
    <div style="background:${BRAND};color:#fff;padding:24px;border-radius:8px 8px 0 0">
      <h1 style="margin:0;font-size:22px">New contact form message</h1>
    </div>
    <div style="border:1px solid #eee;border-top:none;padding:24px;border-radius:0 0 8px 8px">
      <p><strong>From:</strong> ${data.name} (${data.email})</p>
      <p style="white-space:pre-wrap">${data.message}</p>
    </div>
  </div>`;
}

export async function sendContactEmail(data: ContactEmailData): Promise<{
  sent: boolean;
  reason?: string;
}> {
  if (!resend) {
    return { sent: false, reason: "RESEND_API_KEY not configured (stub mode)" };
  }
  await resend.emails.send({
    from: FROM,
    to: ADMIN_EMAIL,
    replyTo: data.email,
    subject: `Contact form: ${data.name}`,
    html: contactHtml(data),
  });
  return { sent: true };
}

export async function sendOrderEmails(data: OrderEmailData): Promise<{
  sent: boolean;
  reason?: string;
}> {
  if (!resend) {
    return { sent: false, reason: "RESEND_API_KEY not configured (stub mode)" };
  }
  await resend.emails.send({
    from: FROM,
    to: data.customerEmail,
    subject: `Your Sabna Gym order #${data.orderId}`,
    html: orderHtml(data, "Thanks for your order!"),
  });
  await resend.emails.send({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `New order #${data.orderId}`,
    html: orderHtml(data, "New order received"),
  });
  return { sent: true };
}
