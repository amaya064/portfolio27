"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/content";

type ProfilePhotoProps = {
  src: string;
  alt: string;
  initials: string;
};

// Shows your photo from /public. If the file is missing, shows your initials instead.
export default function ProfilePhoto({ src, alt, initials }: ProfilePhotoProps) {
  const [failed, setFailed] = useState(!src); // no photo uploaded yet: show initials
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before React hydrates, so check it once on mount too.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <>
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-200 via-neutral-100 to-neutral-300 text-6xl font-bold tracking-widest text-neutral-500 dark:from-neutral-800 dark:via-neutral-900 dark:to-neutral-700 dark:text-neutral-400"
      >
        <span className="drop-shadow-sm">{initials}</span>
      </div>
      {!failed && (
        // Plain <img> so a missing file is caught above instead of showing a broken icon.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={assetUrl(src)}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out hover:scale-105"
          onError={() => setFailed(true)}
          fetchPriority="high"
        />
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-900/25 via-transparent to-transparent"
      />
    </>
  );
}