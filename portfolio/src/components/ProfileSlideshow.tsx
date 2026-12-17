"use client";

import { useEffect, useState } from "react";
import { assetUrl } from "@/lib/content";

type ProfileSlideshowProps = {
  photos: string[];
  alt: string;
  initials: string;
  interval?: number; // milliseconds each photo stays on screen
};

// Rotates through your profile photos with a soft crossfade and a slow zoom.
// Pauses while the mouse is over the photo, and respects "reduce motion" settings.
export default function ProfileSlideshow({ photos, alt, initials, interval = 5000 }: ProfileSlideshowProps) {
  const sources = photos.map((photo) => assetUrl(photo)).filter(Boolean);
  const count = sources.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (count < 2 || paused) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), interval);
    return () => clearInterval(timer);
  }, [count, paused, interval]);

  const active = count ? index % count : 0;

  return (
    <div
      className="group absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Shown until a photo is uploaded */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-neutral-200 text-6xl font-semibold text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400"
      >
        {initials}
      </div>

      {sources.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={`${src}-${i}`}
          src={src}
          alt={i === active ? alt : ""}
          aria-hidden={i !== active}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1400ms] ease-in-out motion-reduce:transition-none ${
            i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
          }`}
        />
      ))}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2" role="tablist" aria-label="Profile photos">
          {sources.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show photo ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === active ? "w-6 bg-white shadow" : "w-2 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
