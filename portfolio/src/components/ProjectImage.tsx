"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/content";

type ProjectImageProps = {
  src?: string;
  alt: string;
};

// Shows the project screenshot from /public/images/projects. If the file is missing,
// a neutral placeholder is shown instead of a broken-image icon.
export default function ProjectImage({ src, alt }: ProjectImageProps) {
  const [failed, setFailed] = useState(!src);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-800">
      {failed ? (
        <div
          role="img"
          aria-label={`${alt} image coming soon`}
          className="flex h-full w-full items-center justify-center text-sm text-neutral-400 dark:text-neutral-500"
        >
          Project image
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={assetUrl(src)}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      )}
    </div>
  );
}
