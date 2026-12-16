"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  categoriesFor,
  categoryLabel,
  type Category,
  type Photo,
} from "@/lib/photos";
import Lightbox from "@/components/Lightbox";

export default function GalleryGrid({
  photos,
  limit,
}: {
  photos: Photo[];
  /** When set, only this many photos show until the user taps "Explore more". */
  limit?: number;
}) {
  const [active, setActive] = useState<Category>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const categories = useMemo(() => categoriesFor(photos), [photos]);

  const filtered = useMemo(
    () =>
      active === "all" ? photos : photos.filter((p) => p.category === active),
    [active, photos]
  );

  // Preview a few photos until expanded; once expanded, show everything.
  const isPreview = Boolean(limit) && !expanded;
  const visible = isPreview ? filtered.slice(0, limit) : filtered;
  const hasMore = limit ? filtered.length > visible.length : false;

  if (photos.length === 0) {
    return (
      <p className="py-20 text-center text-white/50">
        No photos to show right now. Please check back soon.
      </p>
    );
  }

  return (
    <div>
      {/* Category filter (only shown when there's more than one genre) */}
      {categories.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = cat.key === active;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActive(cat.key);
                  setLightboxIndex(null);
                }}
                className={`rounded-full border px-5 py-2 text-xs tracking-wide transition-colors ${
                  isActive
                    ? "border-white bg-white text-black"
                    : "border-white/20 text-white/60 hover:border-white/50 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Preview: a compact row of equal-size thumbnails. Expanded: full masonry. */}
      <div
        className={
          isPreview
            ? "grid grid-cols-3 gap-3"
            : // Mobile: plain block stacking (a real single column). Only switch
              // to CSS multi-column masonry at sm+ — multi-column with lazy
              // images is unreliable on mobile browsers, so avoid it there.
              "gap-4 [&>*]:mb-4 sm:columns-2 lg:columns-3"
        }
      >
        {visible.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxIndex(i)}
            className={`group relative block w-full overflow-hidden rounded-sm bg-white/5 tilt-card ${
              isPreview ? "aspect-square" : ""
            }`}
            // Expanded cards get their real aspect ratio as a fixed box, so the
            // image always has a size to fill (mobile browsers collapse `h-auto`
            // inside this card). Same proportions as the photo → no cropping.
            style={
              isPreview
                ? undefined
                : { aspectRatio: `${photo.width} / ${photo.height}` }
            }
            aria-label={`View ${photo.alt || categoryLabel(photo.category)}`}
          >
            <Image
              src={photo.thumbSrc}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="p-5">
                {photo.title && (
                  <p className="text-sm font-medium">{photo.title}</p>
                )}
                <p className="mt-0.5 text-xs text-white/60">
                  {categoryLabel(photo.category)}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="text-sm text-white/60 underline underline-offset-4 transition-colors hover:text-white"
          >
            Explore more →
          </button>
        </div>
      )}

      {visible.length === 0 && (
        <p className="py-20 text-center text-white/50">
          No photos in this category yet.
        </p>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          photos={visible}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </div>
  );
}
