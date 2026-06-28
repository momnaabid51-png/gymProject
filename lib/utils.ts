export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function exVat(amount: number): number {
  // Display an "ex. VAT" price (20% VAT assumed) to mirror the reference design
  return Math.round((amount / 1.2) * 100) / 100;
}
