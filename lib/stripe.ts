import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY ?? "";

export const hasStripeCredentials = Boolean(secretKey);

// Only instantiate when a key is present; otherwise expose null so callers can
// degrade gracefully (full-stack-with-stubs scope).
export const stripe: Stripe | null = secretKey
  ? new Stripe(secretKey, { apiVersion: "2024-06-20" })
  : null;
