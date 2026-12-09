"use client";

import { useState } from "react";
import Image from "next/image";
import { cloudinaryUrl } from "@/lib/media";

interface OptimizedImageProps {
  src: string;
  alt: string;
  aspectRatio?: string;
  priority?: boolean;
  className?: string;
  fill?: boolean;
}

export function OptimizedImage({
  src,
  alt,
  aspectRatio = "16/9",
  priority = false,
  className = "",
  fill = false,
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);

  const resolvedSrc = src.startsWith("http") ? src : cloudinaryUrl(src);

  if (hasError) {
    return (
      <div
        className={`bg-gradient-to-br from-[var(--color-bg-card)] to-[var(--color-bg-elevated)] flex items-center justify-center ${className}`}
        style={fill ? { position: "absolute", inset: 0 } : { aspectRatio }}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,169,110,0.1)_0%,_transparent_70%)]" />
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          className="text-[var(--color-gold)] opacity-30"
        >
          <rect
            x="6"
            y="6"
            width="36"
            height="36"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="17" cy="17" r="3" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M42 30l-10-10L8 44"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
        className={`object-cover ${className}`}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <div style={{ aspectRatio }} className={`relative overflow-hidden ${className}`}>
      <Image
        src={resolvedSrc}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
