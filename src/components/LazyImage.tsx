import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * LazyImage — native lazy-loaded <img> with a skeleton shimmer placeholder
 * that fades into a blurred preview while the full image decodes.
 */
export function LazyImage({
  src,
  alt,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse"
          style={{
            background:
              "linear-gradient(110deg, color-mix(in oklab, var(--muted) 90%, transparent) 30%, color-mix(in oklab, var(--canvas-warm) 80%, transparent) 50%, color-mix(in oklab, var(--muted) 90%, transparent) 70%)",
            backgroundSize: "200% 100%",
          }}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-all duration-700",
          loaded ? "scale-100 opacity-100 blur-0" : "scale-105 opacity-0 blur-md",
          imgClassName,
        )}
      />
    </div>
  );
}
