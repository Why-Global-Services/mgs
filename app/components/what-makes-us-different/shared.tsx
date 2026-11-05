import type { WhatMakesUsDifferentPage as Page } from "../../content/whatMakesUsDifferent";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a7438] sm:text-xs">
      {children}
    </p>
  );
}

export function FeatureLink({ page }: { page: Page }) {
  return (
    <a
      href="#page-experiences"
      className="mt-7 inline-flex items-center gap-3 border-b border-[#b38a49] pb-2 text-sm font-semibold text-[#730404] transition-colors hover:text-[#a07835] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#730404]"
    >
      Explore {page.title}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

export function PageImage({
  src,
  alt,
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      className={`block h-full w-full object-cover ${className}`}
    />
  );
}
