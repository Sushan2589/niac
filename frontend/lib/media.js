// Shared client & server media URL normalization helper
// Rewrites broken cdn.niac.org.np URLs (Cloudflare Error 1000) to the working R2 public bucket.

const R2_PUBLIC_URL =
  process.env.NEXT_PUBLIC_R2_PUBLIC_URL ||
  "https://pub-6a8b798bea3849c8aa4beb569a2df606.r2.dev";

export function normalizeMediaUrl(url) {
  if (!url || typeof url !== "string") return url;
  return url
    .replace(/^https?:\/\/cdn\.niac\.org\.np/i, R2_PUBLIC_URL)
    .replace(/^http:\/\/niachosting\.pythonanywhere\.com/i, "https://niachosting.pythonanywhere.com");
}

export function normalizeHtmlMedia(html) {
  if (!html || typeof html !== "string") return html;
  return html.replace(/https?:\/\/cdn\.niac\.org\.np/gi, R2_PUBLIC_URL);
}

export function normalizeService(item) {
  if (!item) return item;
  return {
    ...item,
    featured_image: normalizeMediaUrl(item.featured_image),
    featured_image_url: normalizeMediaUrl(item.featured_image_url),
    description: normalizeHtmlMedia(item.description),
    gallery_images: Array.isArray(item.gallery_images)
      ? item.gallery_images.map((g) => ({
          ...g,
          image: normalizeMediaUrl(g.image),
          image_url: normalizeMediaUrl(g.image_url),
        }))
      : item.gallery_images,
  };
}

export function normalizeBlog(item) {
  if (!item) return item;
  return {
    ...item,
    featured_image: normalizeMediaUrl(item.featured_image),
    content: normalizeHtmlMedia(item.content),
  };
}

export function normalizeBulletin(item) {
  if (!item) return item;
  return {
    ...item,
    image: normalizeMediaUrl(item.image),
    image_url: normalizeMediaUrl(item.image_url),
  };
}

export function normalizeTeam(item) {
  if (!item) return item;
  return {
    ...item,
    photo: normalizeMediaUrl(item.photo),
    photo_url: normalizeMediaUrl(item.photo_url),
  };
}

export const BLOG_FALLBACK_IMAGES = [
  "/images/adr-2025-1.webp",
  "/images/adr-2025-2.webp",
  "/images/past-events-2024-2.jpeg",
  "/images/past-events-2024-3.jpeg",
  "/images/adr-2025-3.webp",
  "/images/adr-2025-4.webp",
  "/images/niac-slider-1.png",
  "/images/lawbg.jpg",
];

export function getBlogFallbackImage(slugOrTitle = "", index = 0) {
  const s = String(slugOrTitle || "").toLowerCase();
  if (s.includes("bulletin")) return "/images/niac-slider-1.png";
  if (s.includes("mou") || s.includes("pinsent")) return "/images/past-events-2024-3.jpeg";
  if (s.includes("training")) return "/images/past-events-2024.jpeg";
  if (s.includes("kcmc") || s.includes("mediation")) return "/images/adr-2025-4.webp";
  if (s.includes("rules") || s.includes("arbitration")) return "/images/lawbg.jpg";
  if (s.includes("summit") || s.includes("adr-week")) return "/images/screen.png";
  let hash = index;
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  }
  return BLOG_FALLBACK_IMAGES[hash % BLOG_FALLBACK_IMAGES.length];
}

export function normalizeEvent(item) {
  if (!item) return item;
  return {
    ...item,
    featured_image: normalizeMediaUrl(item.featured_image),
    image_url: normalizeMediaUrl(item.image_url),
    description: normalizeHtmlMedia(item.description),
  };
}
