import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sabna Gym — Commercial-Grade Gym Equipment",
  description:
    "Sabna Gym supplies commercial-grade dumbbells, racks, benches and cardio equipment built to last, session after session.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    title: "Sabna Gym — Commercial-Grade Gym Equipment",
    description: "Built for strength. Made for fitness.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
