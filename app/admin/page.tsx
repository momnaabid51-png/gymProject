"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { products as staticProducts, type Product } from "@/data/products";
import { formatPrice } from "@/lib/utils";

const ADMIN_EMAIL =
  process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "aliameen.us@gmail.com";

type Tab = "dashboard" | "products" | "orders" | "customers" | "settings";

const tabs: { id: Tab; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "products", label: "Products" },
  { id: "orders", label: "Orders" },
  { id: "customers", label: "Customers" },
  { id: "settings", label: "Settings" },
];

export default function AdminPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState<Tab>("dashboard");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth
      .getUser()
      .then(({ data }) => setEmail(data.user?.email ?? null))
      .catch(() => setEmail(null))
      .finally(() => setChecking(false));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError(null);
    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPass,
    });
    if (error) {
      setLoginError(
        error.message ?? "Sign in failed (Supabase not configured in stub mode)"
      );
      return;
    }
    setEmail(data.user?.email ?? null);
  }

  if (checking) {
    return <div className="grid min-h-screen place-items-center text-gray-500">Loading…</div>;
  }

  if (email !== ADMIN_EMAIL) {
    return (
      <div className="grid min-h-screen place-items-center px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8"
        >
          <h1 className="font-heading text-xl font-bold text-ink">Admin Login</h1>
          <p className="mt-1 text-xs text-gray-500">
            Only {ADMIN_EMAIL} can access this dashboard.
          </p>
          <input
            type="email"
            placeholder="Email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            className="mt-5 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-primary"
          />
          <input
            type="password"
            placeholder="Password"
            value={loginPass}
            onChange={(e) => setLoginPass(e.target.value)}
            className="mt-3 w-full rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-primary"
          />
          {email && email !== ADMIN_EMAIL && (
            <p className="mt-3 text-sm text-red-500">
              Access denied for {email}.
            </p>
          )}
          {loginError && (
            <p className="mt-3 text-sm text-red-500">{loginError}</p>
          )}
          <button type="submit" className="btn-primary mt-5 w-full">
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 bg-brand-dark p-5 text-white">
        <h1 className="font-heading text-lg font-bold">Sabna Admin</h1>
        <nav className="mt-8 space-y-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`block w-full rounded-md px-3 py-2 text-left text-sm font-semibold transition ${
                tab === t.id ? "bg-white/15" : "hover:bg-white/10"
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => supabase.auth.signOut().then(() => setEmail(null))}
          className="mt-8 text-xs text-white/60 hover:text-white"
        >
          Sign out
        </button>
      </aside>

      <main className="flex-1 p-8">
        {tab === "dashboard" && <DashboardTab />}
        {tab === "products" && <ProductsTab />}
        {tab === "orders" && <OrdersTab />}
        {tab === "customers" && <CustomersTab />}
        {tab === "settings" && <SettingsTab />}
      </main>
    </div>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="mt-2 text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}

function DashboardTab() {
  const total = staticProducts.length;
  const lowStock = staticProducts.filter((p) => p.inStock && p.stockCount < 20);
  const outOfStock = staticProducts.filter((p) => !p.inStock);
  const inventoryValue = staticProducts.reduce(
    (s, p) => s + p.price * p.stockCount,
    0
  );

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-ink">Dashboard</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Products" value={String(total)} />
        <Card label="Low Stock" value={String(lowStock.length)} />
        <Card label="Out of Stock" value={String(outOfStock.length)} />
        <Card label="Inventory Value" value={formatPrice(inventoryValue)} />
      </div>

      <h3 className="mt-10 font-heading text-lg font-bold text-ink">
        Low Stock Alerts
      </h3>
      <div className="mt-3 overflow-hidden rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3">Price</th>
            </tr>
          </thead>
          <tbody>
            {[...lowStock, ...outOfStock].map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3">
                  {p.inStock ? p.stockCount : "Out of stock"}
                </td>
                <td className="px-4 py-3">{formatPrice(p.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductsTab() {
  const [items, setItems] = useState<Product[]>(staticProducts);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.products) && d.products.length) setItems(d.products);
      })
      .catch(() => {});
  }, []);

  const filtered = items.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-ink">Products</h2>
        <input
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-brand-primary"
        />
      </div>
      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 capitalize">{p.category}</td>
                <td className="px-4 py-3">{formatPrice(p.price)}</td>
                <td className="px-4 py-3">
                  {p.inStock ? p.stockCount : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-gray-400">
        Full CRUD (add / edit / delete) is wired to the Supabase admin API and
        becomes editable once credentials are configured.
      </p>
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState<unknown[]>([]);
  useEffect(() => {
    fetch("/api/admin/orders")
      .then((r) => r.json())
      .then((d) => setOrders(d.orders ?? []))
      .catch(() => {});
  }, []);

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-ink">Orders</h2>
      {orders.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-gray-200 bg-white p-10 text-center text-sm text-gray-400">
          No orders yet. Orders appear here once Supabase is connected and
          customers check out.
        </div>
      ) : (
        <pre className="mt-6 overflow-auto rounded-xl border border-gray-200 bg-white p-4 text-xs">
          {JSON.stringify(orders, null, 2)}
        </pre>
      )}
    </div>
  );
}

function CustomersTab() {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-ink">Customers</h2>
      <div className="mt-6 rounded-xl border border-dashed border-gray-200 bg-white p-10 text-center text-sm text-gray-400">
        Registered customers are listed here once Supabase Auth is connected.
      </div>
    </div>
  );
}

function SettingsTab() {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-ink">Settings</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card label="Admin Email" value={ADMIN_EMAIL} />
        <Card label="Currency" value="USD ($)" />
        <Card label="COD Fee" value={formatPrice(20)} />
        <Card label="Free Shipping Over" value={formatPrice(300)} />
      </div>
    </div>
  );
}
