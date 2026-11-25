import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  compress: true,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/en",
        destination: "/",
        permanent: true,
      },
      {
        source: "/en/instagram",
        destination: "/instagram",
        permanent: true,
      },
      {
        source: "/en/facebook",
        destination: "/facebook",
        permanent: true,
      },
      {
        source: "/en/blog",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/en/blog/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/como-baixar-reels-do-instagram",
        destination: "/pt/instagram",
        permanent: true,
      },
      {
        source: "/como-baixar-reels-do-facebook",
        destination: "/pt/facebook",
        permanent: true,
      },
      {
        source: "/en/how-to-download-instagram-reels",
        destination: "/instagram",
        permanent: true,
      },
      {
        source: "/en/how-to-download-facebook-reels",
        destination: "/facebook",
        permanent: true,
      },
      // Redirect legacy root Portuguese blog URLs to /pt/blog/:slug
      ...[
        "por-que-nao-consigo-baixar-reels-do-instagram-solucoes",
        "como-baixar-capa-thumbnail-reels-instagram-hd",
        "como-baixar-videos-e-reels-do-facebook-share-r-fb-watch",
        "por-que-reels-baixado-fica-sem-audio-como-resolver",
        "como-organizar-e-arquivar-reels-baixados",
        "resolucao-dimensoes-reels-instagram-facebook-1080p",
        "como-baixar-audio-reels-instagram-mp3",
        "como-baixar-reels-do-instagram-e-facebook",
        "melhores-ferramentas-para-baixar-reels-online",
      ].map((slug) => ({
        source: `/blog/${slug}`,
        destination: `/pt/blog/${slug}`,
        permanent: true,
      })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Content-Signal",
            value: "search=yes, ai-input=yes, ai-train=no",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/(llms.txt|llms-full.txt|\\.well-known/.*)",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Vary",
            value: "Accept",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
