import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.baixarreels.bond";
  // Stable release date for static pages prevents unnecessary crawler churn
  const releaseDate = new Date("2026-11-06T18:00:00.000Z");

  // Core service and informational landing pages (Portuguese + English)
  const staticRoutes: MetadataRoute.Sitemap = [
    // Portuguese Core Pages
    {
      url: `${baseUrl}`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 1.0,
      alternates: {
        languages: {
          "pt-BR": baseUrl,
          "pt": baseUrl,
          "en": `${baseUrl}/en`,
          "x-default": baseUrl,
        },
      },
    },
    {
      url: `${baseUrl}/instagram`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/instagram`,
          "pt": `${baseUrl}/instagram`,
          "en": `${baseUrl}/en/instagram`,
          "x-default": `${baseUrl}/instagram`,
        },
      },
    },
    {
      url: `${baseUrl}/facebook`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/facebook`,
          "pt": `${baseUrl}/facebook`,
          "en": `${baseUrl}/en/facebook`,
          "x-default": `${baseUrl}/facebook`,
        },
      },
    },
    {
      url: `${baseUrl}/como-baixar-reels-do-instagram`,
      lastModified: releaseDate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/como-baixar-reels-do-instagram`,
          "pt": `${baseUrl}/como-baixar-reels-do-instagram`,
          "en": `${baseUrl}/en/how-to-download-instagram-reels`,
          "x-default": `${baseUrl}/como-baixar-reels-do-instagram`,
        },
      },
    },
    {
      url: `${baseUrl}/como-baixar-reels-do-facebook`,
      lastModified: releaseDate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/como-baixar-reels-do-facebook`,
          "pt": `${baseUrl}/como-baixar-reels-do-facebook`,
          "en": `${baseUrl}/en/how-to-download-facebook-reels`,
          "x-default": `${baseUrl}/como-baixar-reels-do-facebook`,
        },
      },
    },

    // English Core Pages (US & Global Markets)
    {
      url: `${baseUrl}/en`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.95,
      alternates: {
        languages: {
          "pt-BR": baseUrl,
          "pt": baseUrl,
          "en": `${baseUrl}/en`,
          "x-default": baseUrl,
        },
      },
    },
    {
      url: `${baseUrl}/en/instagram`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/instagram`,
          "pt": `${baseUrl}/instagram`,
          "en": `${baseUrl}/en/instagram`,
          "x-default": `${baseUrl}/instagram`,
        },
      },
    },
    {
      url: `${baseUrl}/en/facebook`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/facebook`,
          "pt": `${baseUrl}/facebook`,
          "en": `${baseUrl}/en/facebook`,
          "x-default": `${baseUrl}/facebook`,
        },
      },
    },
    {
      url: `${baseUrl}/en/how-to-download-instagram-reels`,
      lastModified: releaseDate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/como-baixar-reels-do-instagram`,
          "pt": `${baseUrl}/como-baixar-reels-do-instagram`,
          "en": `${baseUrl}/en/how-to-download-instagram-reels`,
          "x-default": `${baseUrl}/como-baixar-reels-do-instagram`,
        },
      },
    },
    {
      url: `${baseUrl}/en/how-to-download-facebook-reels`,
      lastModified: releaseDate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/como-baixar-reels-do-facebook`,
          "pt": `${baseUrl}/como-baixar-reels-do-facebook`,
          "en": `${baseUrl}/en/how-to-download-facebook-reels`,
          "x-default": `${baseUrl}/como-baixar-reels-do-facebook`,
        },
      },
    },

    // Global Hubs & Legal
    {
      url: `${baseUrl}/blog`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contato`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacidade`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/termos`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/politica-de-cookies`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/aviso-legal`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/copyright`,
      lastModified: releaseDate,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  // Dynamic editorial blog post routes
  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: "weekly",
    priority: post.featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...blogRoutes];
}
