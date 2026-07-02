"use client";

import { useMemo, useState } from "react";
import { products, categories, getCategoryName } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function ShopClient({
  initialCategory,
  initialSearch,
}: {
  initialCategory?: string;
  initialSearch?: string;
}) {
  const [category, setCategory] = useState(initialCategory ?? "all");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState(initialSearch ?? "");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        getCategoryName(p.category).toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
    }
    return list;
  }, [category, sort, search]);

  const heading =
    category === "all" ? "Shop All Equipment" : getCategoryName(category);

  return (
    <>
      {/* Page hero */}
      <section className="bg-brand-dark py-14 text-center text-white">
        <div className="container-x">
          <p className="text-xs uppercase tracking-wide text-white/60">
            Home / {heading}
          </p>
          <h1 className="mt-3 font-heading text-3xl font-bold uppercase sm:text-h2">
            {heading}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/70">
            Commercial-grade gym equipment engineered for durability, safety and
            performance — whether you&apos;re building a home gym or kitting out a
            full commercial facility.
          </p>
        </div>
      </section>

      <div className="container-x py-10">
        {/* Filter + sort bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCategory("all")}
              className={`rounded-pill px-4 py-1.5 text-sm font-semibold transition ${
                category === "all"
                  ? "bg-brand-primary text-white"
                  : "bg-gray-100 text-ink hover:bg-gray-200"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => setCategory(c.slug)}
                className={`rounded-pill px-4 py-1.5 text-sm font-semibold transition ${
                  category === c.slug
                    ? "bg-brand-primary text-white"
                    : "bg-gray-100 text-ink hover:bg-gray-200"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products…"
              className="w-48 rounded-md border border-gray-200 px-3 py-1.5 text-sm outline-none focus:border-brand-primary"
            />
            <label className="flex items-center gap-2 text-sm">
              <span className="text-gray-500">Sort:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-md border border-gray-200 px-3 py-1.5 text-sm outline-none focus:border-brand-primary"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-5 text-sm text-gray-500">
          Showing {filtered.length} product{filtered.length !== 1 && "s"}
          {search && (
            <>
              {" "}
              for &ldquo;<span className="font-medium text-ink">{search}</span>
              &rdquo;
            </>
          )}
        </p>

        <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-20 text-center text-gray-500">
            {search
              ? `No products match "${search}".`
              : "No products found in this category."}
          </p>
        )}
      </div>
    </>
  );
}
