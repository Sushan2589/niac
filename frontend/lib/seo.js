// SEO Utilities for structured data and metadata — NIAC

export const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://niac.org.np";

export const siteMetadata = {
  title: "NIAC - Nepal International ADR Center",
  titleTemplate: "%s | NIAC",
  description:
    "Nepal International ADR Center (NIAC) is a premier dispute resolution institution in Kathmandu, Nepal providing accessible, credible Arbitration, Mediation, and ADR services across the Asia-Pacific region.",
  keywords:
    "NIAC, Nepal International ADR Center, arbitration Nepal, mediation Nepal, Kathmandu ADR, Asia ADR Summit 2027, Nepal ADR Week, APCAM, KCMC, international arbitration",
  ogImage: `${baseUrl}/images/screen.png`,
};

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: "Nepal International ADR Center (NIAC)",
    alternateName: "NIAC",
    description:
      "Accessible and credible Arbitration and Mediation forum in Nepal and the Asia-Pacific region.",
    url: baseUrl,
    logo: `${baseUrl}/images/niac-logo.png`,
    image: `${baseUrl}/images/screen.png`,
    sameAs: [
      "https://www.facebook.com/niac.asia",
      "https://x.com/adr_nepal",
      "https://www.linkedin.com/company/nepal-international-adr-center/",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati",
      postalCode: "44600",
      addressCountry: "NP",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: "secretariat@niac.org.np",
      contactType: "Secretariat & Dispute Resolution Services",
      availableLanguage: ["English", "Nepali"],
    },
    areaServed: [
      { "@type": "Country", name: "Nepal" },
      { "@type": "Place", name: "Asia-Pacific" },
    ],
  };
}

export function generateTeamSchema(team) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: team.full_name,
    jobTitle: team.job_title || "ADR Panelist",
    image: team.photo_url,
    description:
      team.short_bio ||
      team.professional_background ||
      `${team.full_name} is an accredited panelist at Nepal International ADR Center (NIAC).`,
    url: `${baseUrl}/team/${team.slug}`,
    knowsAbout: team.specializations?.split(",").map((s) => s.trim()) || [],
    worksFor: {
      "@type": "Organization",
      name: "Nepal International ADR Center (NIAC)",
      url: baseUrl,
    },
    ...(team.email && { email: team.email }),
    ...(team.phone && { telephone: team.phone }),
  };
}

export function generateBlogSchema(blog) {
  const authorNames = Array.isArray(blog.author)
    ? blog.author.map((author) => author.name).filter(Boolean)
    : blog.author
      ? [blog.author]
      : [];

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.featured_image,
    datePublished: blog.published_date || blog.created_at,
    dateModified: blog.updated_date || blog.published_date || blog.created_at,
    author:
      authorNames.length > 0
        ? authorNames.map((name) => ({
            "@type": "Person",
            name,
          }))
        : {
            "@type": "Organization",
            name: "Nepal International ADR Center (NIAC)",
          },
    publisher: {
      "@type": "Organization",
      name: "Nepal International ADR Center (NIAC)",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/images/niac-logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blogs/${blog.slug}`,
    },
    url: `${baseUrl}/blogs/${blog.slug}`,
  };
}

export function generateServiceSchema(area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.name,
    description:
      area.description?.replace(/<[^>]*>/g, "").substring(0, 300) ||
      `${area.name} services at Nepal International ADR Center (NIAC).`,
    provider: {
      "@type": "Organization",
      name: "Nepal International ADR Center (NIAC)",
      url: baseUrl,
    },
    url: `${baseUrl}/services/${area.slug}`,
    areaServed: {
      "@type": "Country",
      name: "Nepal",
    },
  };
}

export function generateBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url === "/" ? baseUrl : `${baseUrl}${item.url}`,
    })),
  };
}
