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

// Bulk WordPress migration stamped all imported posts with this single import date.
// Any post updated in Django Admin to a real date automatically bypasses this fallback.
const BULK_IMPORT_DATE = "2026-05-28";

const ARCHIVED_BLOG_DATES = {
  "asia-adr-summit-2026-2nd-nepal-adr-week": "Summit 2027 Notice",
  "niac-as-a-partner-in-swiss-arbitration-summit-2025": "2025",
  "nepal-adr-week-2024": "2024",
  "kathmandu-declaration-2024": "2024",
  "experts-from-nepal-and-bangladesh-to-deliberate-virtually-on-4-december-2021-about-commercial-dispute-resolution-through-mediation":
    "December 4, 2021",
  "niac-professional-training-march-2021": "March 2021",
  "niac-bulletin-2021": "2021",
  "niac-arbitration-rules-2077-in-english-2": "NIAC Rules 2077",
  "niac-arbitration-rules": "NIAC Rules 2077",
  "niacs-kcmc-mediation-rules": "KCMC Rules 2077",
};

/**
 * Formats a blog's publication date Admin-first:
 * - If Django Admin has a real date (anything other than the bulk import artifact
 *   `2026-05-28`), formats and displays that exact date verbatim.
 * - If the post still carries the bulk WordPress import artifact `2026-05-28`,
 *   displays the verified historical date/year when known, or a clean editorial
 *   label ("NIAC Archive") instead of repeating a misleading date on every post.
 */
export function formatBlogDate(blog, variant = "long") {
  if (!blog) return "NIAC Journal";
  const rawDate = blog.published_date;

  if (rawDate && rawDate !== BULK_IMPORT_DATE) {
    const parsed = new Date(`${rawDate}T00:00:00`);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleDateString("en-US", {
        month: variant === "short" ? "short" : "long",
        day: "numeric",
        year: "numeric",
      });
    }
  }

  const slug = String(blog.slug || "").toLowerCase();
  if (ARCHIVED_BLOG_DATES[slug]) {
    return ARCHIVED_BLOG_DATES[slug];
  }

  const titleOrSlug = `${blog.title || ""} ${slug}`;
  const yearMatch = titleOrSlug.match(/\b(201[3-9]|202[0-5])\b/);
  if (yearMatch) {
    return yearMatch[1];
  }

  return blog.category || "NIAC Archive";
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
