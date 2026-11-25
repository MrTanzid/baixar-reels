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
          en: baseUrl,
          "pt-BR": `${baseUrl}/pt`,
          pt: `${baseUrl}/pt`,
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
          en: `${baseUrl}/instagram`,
          "pt-BR": `${baseUrl}/pt/instagram`,
          pt: `${baseUrl}/pt/instagram`,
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
          en: `${baseUrl}/facebook`,
          "pt-BR": `${baseUrl}/pt/facebook`,
          pt: `${baseUrl}/pt/facebook`,
          "x-default": `${baseUrl}/facebook`,
        },
      },
    },
    {
      url: `${baseUrl}/pt`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.95,
      alternates: {
        languages: {
          en: baseUrl,
          "pt-BR": `${baseUrl}/pt`,
          pt: `${baseUrl}/pt`,
          "x-default": baseUrl,
        },
      },
    },
    {
      url: `${baseUrl}/pt/instagram`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/instagram`,
          "pt-BR": `${baseUrl}/pt/instagram`,
          pt: `${baseUrl}/pt/instagram`,
          "x-default": `${baseUrl}/instagram`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/facebook`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/facebook`,
          "pt-BR": `${baseUrl}/pt/facebook`,
          pt: `${baseUrl}/pt/facebook`,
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
          en: `${baseUrl}/blog`,
          "pt-BR": `${baseUrl}/pt/blog`,
          pt: `${baseUrl}/pt/blog`,
          "x-default": `${baseUrl}/blog`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/blog`,
      lastModified: releaseDate,
      changeFrequency: "daily",
      priority: 0.85,
      alternates: {
        languages: {
          en: `${baseUrl}/blog`,
          "pt-BR": `${baseUrl}/pt/blog`,
          pt: `${baseUrl}/pt/blog`,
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
    const pathPrefix = post.lang === "en" ? "/blog" : "/pt/blog";
    const altPrefix = post.lang === "en" ? "/pt/blog" : "/blog";

    return {
      url: `${baseUrl}${pathPrefix}/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "weekly",
      priority: post.featured ? 0.85 : 0.75,
      ...(post.alternateSlug
        ? {
            alternates: {
              languages: {
                en:
                  post.lang === "en"
                    ? `${baseUrl}${pathPrefix}/${post.slug}`
                    : `${baseUrl}${altPrefix}/${post.alternateSlug}`,
                "pt-BR":
                  post.lang === "pt"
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
