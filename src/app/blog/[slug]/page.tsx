import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog-posts";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import { ArrowLeft, ArrowRight, Calendar, Clock, User, Share2, Sparkles } from "lucide-react";
import { BlogPostContent } from "./blog-post-content";
import { TableOfContents, TOCItem } from "@/components/table-of-contents";
import { ShareButtons } from "@/components/share-buttons";
import { FontResizer } from "@/components/font-resizer";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Artigo não encontrado | BaixarReels" };

  const pageTitle = post.metaTitle || `${post.title} | BaixarReels`;
  const pageDescription = post.metaDescription || post.description;

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `https://www.baixarreels.bond/blog/${post.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://www.baixarreels.bond/blog/${post.slug}`,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
  };
}

const postTocs: Record<string, TOCItem[]> = {
  "como-baixar-reels-do-instagram-e-facebook": [
    { id: "como-baixar-reels-instagram", title: "Como Baixar Reels do Instagram no Celular ou PC" },
    { id: "como-baixar-reels-facebook", title: "Como Baixar Reels do Facebook em Alta Definição" },
    { id: "evitar-gravar-tela", title: "Por Que Evitar Gravar a Tela do Celular" },
    { id: "extratores-vs-aplicativos", title: "Diferença Entre Extratores Web e Aplicativos Móveis" },
    { id: "diretrizes-eticas", title: "Diretrizes Éticas e Legais de Uso" },
    { id: "organizar-arquivar", title: "Dicas Para Organizar e Arquivar Seus Vídeos" },
    { id: "duvidas-frequentes", title: "Perguntas Frequentes (FAQ)" },
  ],
  "melhores-ferramentas-para-baixar-reels-online": [
    { id: "melhor-forma-baixar-reels", title: "Qual É a Melhor Forma de Baixar Reels Online" },
    { id: "comparativo-5-metodos", title: "Comparativo Entre os 5 Métodos Mais Usados" },
    { id: "evitar-login-aplicativos", title: "Por Que Nunca Informar Seu Login em Aplicativos" },
    { id: "analise-detalhada", title: "Análise Detalhada das 5 Opções" },
    { id: "conclusao-recomendacao", title: "Conclusão e Recomendação" },
    { id: "duvidas-comparativo", title: "Perguntas Frequentes" },
  ],
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: "BaixarReels",
      logo: {
        "@type": "ImageObject",
        url: "https://www.baixarreels.bond/logo.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.baixarreels.bond/blog/${post.slug}`,
    },
  };

  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond" },
    { name: "Blog", url: "https://www.baixarreels.bond/blog" },
    { name: post.title, url: `https://www.baixarreels.bond/blog/${post.slug}` },
  ];

  const tocItems = postTocs[post.slug] || [];

  return (
    <article className="py-12 bg-black min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbStructuredData items={breadcrumbItems} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between gap-4 mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-[#a7f432] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Blog</span>
          </Link>
          <div className="text-xs font-mono text-zinc-500">
            Artigo Técnico
          </div>
        </div>

        {/* Post Header */}
        <header className="space-y-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#141414] text-[#a7f432] border border-[#27272a] shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#a7f432]" />
            <span>{post.category}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            {post.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-3 pb-4 border-b border-[#1f1f1f] text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5 text-zinc-200">
              <User className="w-3.5 h-3.5 text-[#a7f432]" />
              <span>{post.author.name}</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.publishedAt}</span>
            </div>
            <span>·</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readingTime}</span>
            </div>
          </div>
        </header>

        {/* Hero Cover Image */}
        <div className="rounded-2xl border border-[#1f1f1f] overflow-hidden aspect-[16/9] bg-zinc-950 relative shadow-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>

        {/* Action Bar: Share + Font Resizer */}
        <div className="flex flex-wrap items-center justify-between gap-3 my-6 p-3 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f]">
          <ShareButtons title={post.title} />
          <FontResizer targetSelector="article" />
        </div>

        {/* Table of Contents */}
        {tocItems.length > 0 && (
          <TableOfContents items={tocItems} className="my-6" />
        )}

        {/* Dynamic Post Content Component */}
        <BlogPostContent slug={post.slug} />

        {/* Bottom Social Sharing Box */}
        <div className="my-8 p-4 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-mono text-zinc-300 text-center sm:text-left">
            Gostou deste conteúdo? Compartilhe com sua rede:
          </div>
          <ShareButtons title={post.title} />
        </div>

        {/* Bottom CTA Box */}
        <div className="my-14 p-6 sm:p-8 rounded-3xl border border-[#1f1f1f] bg-[#0c0c0c] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#a7f432]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Pronto para testar?</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Baixe Reels em 1080p agora mesmo
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Cole a URL no nosso baixador e salve o arquivo MP4 limpo em segundos.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#a7f432] hover:bg-[#bbf758] active:scale-[0.98] text-black font-bold text-xs font-mono transition-all shrink-0 shadow-[0_0_20px_rgba(167,244,50,0.2)]"
          >
            <span>Usar Downloader Grátis</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
