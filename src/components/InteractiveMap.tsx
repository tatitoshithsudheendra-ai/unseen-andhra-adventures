import { useEffect, useRef, useState } from "react";
import { MapPin, Navigation } from "lucide-react";

declare global {
  interface Window {
    google?: {
      maps?: {
        Map: new (
          el: HTMLElement,
          opts: {
            center: { lat: number; lng: number };
            zoom: number;
            mapTypeControl?: boolean;
            streetViewControl?: boolean;
            fullscreenControl?: boolean;
          },
        ) => unknown;
        Marker: new (opts: {
          position: { lat: number; lng: number };
          map: unknown;
          title?: string;
        }) => {
          addListener: (event: string, cb: () => void) => void;
        };
        InfoWindow: new (opts: { content: string }) => {
          open: (map: unknown, marker: unknown) => void;
        };
      };
    };
    gm_authFailure?: () => void;
  }
}

let googleMapsLoader: Promise<boolean> | null = null;

function loadGoogleMaps(apiKey: string): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.google?.maps?.Map) return Promise.resolve(true);
  if (!apiKey) return Promise.resolve(false);

  if (!googleMapsLoader) {
    googleMapsLoader = new Promise<boolean>((resolve) => {
      const prevFailure = window.gm_authFailure;
      window.gm_authFailure = () => {
        prevFailure?.();
        resolve(false);
      };

      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-google-maps-sdk="true"]',
      );
      if (existing) {
        existing.addEventListener("load", () => resolve(Boolean(window.google?.maps?.Map)));
        existing.addEventListener("error", () => resolve(false));
        return;
      }

      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
      script.async = true;
      script.defer = true;
      script.dataset.googleMapsSdk = "true";
      script.onload = () => resolve(Boolean(window.google?.maps?.Map));
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }

  return googleMapsLoader;
}

export function InteractiveMap({
  lat,
  lng,
  title,
  subtitle,
  className = "h-56 w-full",
}: {
  lat: number;
  lng: number;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"loading" | "google" | "osm">("loading");
  const apiKey = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY ?? "";

  useEffect(() => {
    let cancelled = false;
    setMode("loading");

    loadGoogleMaps(apiKey).then((ok) => {
      if (cancelled) return;
      if (!ok || !containerRef.current || !window.google?.maps?.Map) {
        setMode("osm");
        return;
      }

      try {
        const position = { lat, lng };
        const map = new window.google.maps.Map(containerRef.current, {
          center: position,
          zoom: 12,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
        });
        const marker = new window.google.maps.Marker({
          position,
          map,
          title,
        });
        const escapedTitle = title.replace(/[<>&"]/g, "");
        const escapedSub = (subtitle ?? "").replace(/[<>&"]/g, "");
        const info = new window.google.maps.InfoWindow({
          content: `<div style="font-family:Inter,sans-serif;padding:2px 4px"><strong>${escapedTitle}</strong>${
            escapedSub ? `<div style="font-size:12px;color:#555">${escapedSub}</div>` : ""
          }</div>`,
        });
        marker.addListener("click", () => info.open(map, marker));
        setMode("google");
      } catch {
        setMode("osm");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [apiKey, lat, lng, subtitle, title]);

  const delta = 0.08;
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - delta}%2C${
    lat - delta
  }%2C${lng + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className={`relative overflow-hidden bg-muted ${className}`}>
      <div ref={containerRef} className={`h-full w-full ${mode === "osm" ? "hidden" : "block"}`} />
      {mode === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted text-xs text-muted-foreground">
          <MapPin className="mr-1.5 h-4 w-4 animate-bounce text-[color:var(--teal-deep)]" />
          Loading interactive map…
        </div>
      )}
      {mode === "osm" && (
        <iframe
          title={`Map of ${title}`}
          src={osmUrl}
          className="h-full w-full border-0"
          loading="lazy"
        />
      )}
    </div>
  );
}

export function RouteCard({
  lat,
  lng,
  name,
  region,
}: {
  lat: number;
  lng: number;
  name: string;
  region?: string;
}) {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <h3 className="font-display text-base font-semibold">Route guidance</h3>
          <p className="text-xs text-muted-foreground">
            {lat.toFixed(4)}°N, {lng.toFixed(4)}°E
          </p>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--teal-deep)] px-3.5 py-2 text-xs font-semibold text-white shadow-soft transition hover:opacity-95"
        >
          <Navigation className="h-3.5 w-3.5" /> Get Directions
        </a>
      </div>
      <InteractiveMap lat={lat} lng={lng} title={name} subtitle={region} className="h-56 w-full" />
    </div>
  );
}
