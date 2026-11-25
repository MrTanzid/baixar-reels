import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.baixarreels.bond";
  const releaseDate = new Date("2026-11-26T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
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
      url: `${baseUrl}/blog`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/blog`,
          "pt": `${baseUrl}/blog`,
          "en": `${baseUrl}/en/blog`,
          "x-default": `${baseUrl}/blog`,
        },
      },
    },
    {
      url: `${baseUrl}/en/blog`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: {
        languages: {
          "pt-BR": `${baseUrl}/blog`,
          "pt": `${baseUrl}/blog`,
          "en": `${baseUrl}/en/blog`,
          "x-default": `${baseUrl}/blog`,
        },
      },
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

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const pathPrefix = post.lang === "en" ? "/en/blog" : "/blog";
    const altPrefix = post.lang === "en" ? "/blog" : "/en/blog";

    return {
      url: `${baseUrl}${pathPrefix}/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "weekly",
      priority: post.featured ? 0.85 : 0.75,
      ...(post.alternateSlug
        ? {
            alternates: {
              languages: {
                "pt-BR":
                  post.lang === "pt"
                    ? `${baseUrl}${pathPrefix}/${post.slug}`
                    : `${baseUrl}${altPrefix}/${post.alternateSlug}`,
                en:
                  post.lang === "en"
                    ? `${baseUrl}${pathPrefix}/${post.slug}`
                    : `${baseUrl}${altPrefix}/${post.alternateSlug}`,
              },
            },
          }
        : {}),
    };
  });

  return [...staticRoutes, ...blogRoutes];
}
