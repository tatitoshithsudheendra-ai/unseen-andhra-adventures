import { toast } from "sonner";

export async function sharePlace({
  name,
  description,
  lat,
  lng,
}: {
  name: string;
  description: string;
  lat?: number | null;
  lng?: number | null;
}) {
  const mapLink =
    lat != null && lng != null
      ? `\nMap: https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : "";
  const shareText = `${name} — Unseen Andhra\n${description}${mapLink}`;
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: `${name} — Unseen Andhra`,
        text: shareText,
        url: shareUrl,
      });
      return;
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
    }
  }

  try {
    await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    toast.success("Destination details copied to clipboard");
  } catch {
    toast.info(`Share ${name}: ${shareUrl}`);
  }
}
