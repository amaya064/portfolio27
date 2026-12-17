"use client";

// Typed wrapper around LogoLoop.jsx so the rest of the site gets proper prop checking.
import type { ComponentType } from "react";
import LogoLoopBase from "./LogoLoop";

export type LogoItem = { src: string; alt: string; title?: string; href?: string };

type PartnerLogosProps = {
  logos: LogoItem[];
  logoHeight?: number;
  gap?: number;
  speed?: number;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  ariaLabel?: string;
};

const PartnerLogos = LogoLoopBase as unknown as ComponentType<PartnerLogosProps>;

export default PartnerLogos;
