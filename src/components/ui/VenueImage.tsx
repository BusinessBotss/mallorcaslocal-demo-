"use client";

import { useState } from "react";
import Image from "next/image";

interface VenueImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function VenueImage({
  src,
  alt,
  fill = true,
  sizes = "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  className = "object-cover",
}: VenueImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)] flex items-center justify-center"
        role="img"
        aria-label={alt}
      >
        <div className="text-center">
          <svg
            width="40"
            height="40"
            viewBox="0 0 48 48"
            fill="none"
            className="text-[var(--color-gold)] opacity-30 mx-auto mb-2"
          >
            <rect x="6" y="6" width="36" height="36" rx="4" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="17" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
            <path d="M42 30l-10-10L8 44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[10px] text-[var(--color-text-muted)] block">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
