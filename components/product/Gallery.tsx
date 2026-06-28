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
  // Duplicate the single image into thumbnails to mirror the reference layout.
  const thumbs = images.length > 1 ? images : [images[0], images[0], images[0]];

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-50">
        <Image
          src={images[active] ?? images[0]}
          alt={name}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-6"
        />
      </div>
      <div className="mt-4 flex gap-3">
        {thumbs.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(Math.min(i, images.length - 1))}
            className={`relative h-20 w-20 overflow-hidden rounded-lg border bg-gray-50 ${
              active === Math.min(i, images.length - 1)
                ? "border-brand-primary"
                : "border-gray-200"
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
    </div>
  );
}
