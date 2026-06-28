"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

type SessionUser = { email?: string } | null;

export default function AccountPage() {
  const [user, setUser] = useState<SessionUser>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth
      .getUser()
      .then(({ data }) => setUser(data.user ?? null))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    setUser(null);
  }

  if (loading) {
    return (
      <div className="container-x py-24 text-center text-ink/60">Loading…</div>
    );
  }

  if (!user) {
    return (
      <div className="container-x py-24 text-center">
        <h1 className="font-heading text-3xl font-bold uppercase text-ink">
          My Account
        </h1>
        <p className="mt-4 text-ink/60">Please sign in to view your account.</p>
        <Link href="/auth/login" className="btn-primary mt-8">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="container-x py-16">
      <h1 className="font-heading text-3xl font-bold uppercase text-ink">
        My Account
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="h-fit rounded-xl border border-gray-100 p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Signed in as
          </p>
          <p className="mt-1 font-semibold text-ink">{user.email}</p>
          <button
            onClick={signOut}
            className="btn-secondary mt-6 w-full"
          >
            Sign Out
          </button>
        </aside>

        <section>
          <h2 className="font-heading text-lg font-bold uppercase text-ink">
            Order History
          </h2>
          <div className="mt-4 rounded-xl border border-dashed border-gray-200 p-10 text-center text-sm text-ink/50">
            No orders yet. When you place an order it will appear here.
          </div>
        </section>
      </div>
    </div>
  );
}
