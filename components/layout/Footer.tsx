"use client";

import Link from "next/link";
import { useState } from "react";

const shopLinks = [
  { label: "Dumbbells", href: "/shop?category=dumbbells" },
  { label: "Racks & Storage", href: "/shop?category=racks-storage" },
  { label: "Benches", href: "/shop?category=benches" },
  { label: "Cardio", href: "/shop?category=cardio" },
  { label: "Weights & Bars", href: "/shop?category=weights-bars" },
];

const infoLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Delivery Information", href: "/delivery-information" },
  { label: "FAQ", href: "/faq" },
  { label: "Warranty", href: "/warranty" },
  { label: "Return Policy", href: "/returns" },
  { label: "Terms of Service", href: "/terms-of-service" },
];

type SubscribeStatus = "idle" | "loading" | "success" | "error";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<SubscribeStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong");
        return;
      }

      setStatus("success");
      setMessage("You're on the list! Watch your inbox.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error — please try again");
    }
  }

  return (
    <footer className="mt-20 bg-brand-dark text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="text-lg font-bold">Sabna Gym</h3>
          <p className="mt-4 max-w-xs text-sm text-white/70">
            A reliable supplier of affordable, commercial-grade gym equipment
            for sports clubs, health clubs and home gyms — built to last.
          </p>
          <p className="mt-4 text-sm text-white/70">01845 626150</p>
          <p className="text-sm text-white/70">office@sabnagym.com</p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide">Shop Now</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {shopLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide">Information</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {infoLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wide">
            Be First in Line
          </h4>
          <p className="mt-4 text-sm text-white/70">
            Automatic discounts. Early access. Restock reminders. No spam.
          </p>
          <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="rounded-md bg-white/10 px-4 py-2.5 text-sm text-white placeholder-white/50 outline-none focus:bg-white/20"
            />
            <button type="submit" className="btn-primary" disabled={status === "loading"}>
              {status === "loading" ? "Subscribing…" : "Subscribe"}
            </button>
            {message && (
              <p
                className={`text-xs ${
                  status === "error" ? "text-red-300" : "text-emerald-300"
                }`}
              >
                {message}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Sabna Gym</p>
          <div className="flex items-center gap-3">
            {["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay", "Google Pay"].map(
              (p) => (
                <span
                  key={p}
                  className="rounded bg-white/90 px-2 py-1 text-[10px] font-semibold text-brand-dark"
                >
                  {p}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
