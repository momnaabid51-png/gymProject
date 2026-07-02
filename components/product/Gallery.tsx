"use client";

import Image from "next/image";
import { useState } from "react";

export default function Gallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);
  const safeImages = images.length > 0 ? images : ["/products/placeholder.webp"];
  const activeIndex = Math.min(active, safeImages.length - 1);

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-50">
        <Image
          key={safeImages[activeIndex]}
          src={safeImages[activeIndex]}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-6"
        />
      </div>
      {safeImages.length > 1 && (
        <div className="mt-4 flex gap-3">
          {safeImages.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${name} image ${i + 1}`}
              aria-current={activeIndex === i}
              className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 bg-gray-50 transition-colors ${
                activeIndex === i
                  ? "border-brand-primary"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <Image
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                fill
                sizes="80px"
                className="object-contain p-2"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
