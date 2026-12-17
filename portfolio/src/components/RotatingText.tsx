"use client";

import { useEffect, useState } from "react";

type RotatingTextProps = {
  words: string[];
  interval?: number; // milliseconds each word stays visible
};

// All words share one grid cell, so the line keeps the width of the longest word
// and each change is a smooth fade and slide, with no layout jump.
export default function RotatingText({ words, interval = 2800 }: RotatingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <span className="inline-grid align-bottom">
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden={i !== index}
          className={`col-start-1 row-start-1 whitespace-nowrap transition-all duration-700 ease-in-out motion-reduce:transition-none ${
            i === index
              ? "translate-y-0 opacity-100 blur-0"
              : "pointer-events-none translate-y-3 opacity-0 blur-[2px]"
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
