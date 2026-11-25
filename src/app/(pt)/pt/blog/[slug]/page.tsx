import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog-posts";
import { BreadcrumbStructuredData } from "@/components/structured-data";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Bookmark,
} from "lucide-react";
import { BlogPostContent } from "@/components/blog-post-content";
import { TableOfContents, TOCItem } from "@/components/table-of-contents";
import { ShareButtons } from "@/components/share-buttons";
import { FontResizer } from "@/components/font-resizer";
import { Downloader } from "@/components/downloader";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

export async function generateStaticParams() {
  return blogPosts
    .filter((post) => post.lang === "pt")
    .map((post) => ({
      slug: post.slug,
    }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug && p.lang === "pt");
  if (!post) return { title: "Artigo não encontrado | BaixarReels" };

  const pageTitle = post.metaTitle || `${post.title} | BaixarReels`;
  const pageDescription = post.metaDescription || post.description;
  const baseUrl = "https://www.baixarreels.bond";

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: {
      canonical: `${baseUrl}/pt/blog/${post.slug}`,
      ...(post.alternateSlug
        ? {
            languages: {
              en: `${baseUrl}/blog/${post.alternateSlug}`,
              "pt-BR": `${baseUrl}/pt/blog/${post.slug}`,
              pt: `${baseUrl}/pt/blog/${post.slug}`,
            },
          }
        : {}),
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `${baseUrl}/pt/blog/${post.slug}`,
      type: "article",
      locale: "pt_BR",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
  };
}

const postTocs: Record<string, TOCItem[]> = {
  "por-que-nao-consigo-baixar-reels-do-instagram-solucoes": [
    { id: "motivos-principais", title: "Por Que Não Consigo Baixar Reels do Instagram?" },
    { id: "tabela-diagnostico", title: "Tabela Rápida de Diagnóstico e Solução" },
    { id: "seis-motivos-detalhados", title: "Os 6 Motivos Detalhados e O Que Fazer" },
    { id: "faq-nao-consigo", title: "Perguntas Frequentes (FAQ)" },
  ],
  "como-baixar-capa-thumbnail-reels-instagram-hd": [
    { id: "capa-resposta-direta", title: "Como Baixar a Capa (Thumbnail) em HD JPG?" },
    { id: "passo-a-passo-capa", title: "Passo a Passo em 3 Cliques" },
    { id: "dicas-safe-zone-capa", title: "Boas Práticas Para Capas de Reels" },
    { id: "faq-capa", title: "Perguntas Frequentes (FAQ)" },
  ],
  "como-baixar-videos-e-reels-do-facebook-share-r-fb-watch": [
    { id: "fb-links-resposta", title: "Como Baixar Reels do Facebook (/share/r/, /watch e fb.watch)?" },
    { id: "formatos-aceitos-fb", title: "5 Formatos de Link do Facebook Aceitos" },
    { id: "faq-fb-links", title: "Perguntas Frequentes (FAQ)" },
  ],
  "por-que-reels-baixado-fica-sem-audio-como-resolver": [
    { id: "causas-reels-sem-audio", title: "Por Que o Reel Baixado Fica Sem Áudio?" },
    { id: "streams-dash-separados", title: "1. Streams DASH Separados (Vídeo Sem Trilha de Som)" },
    { id: "bloqueio-direitos-autorais", title: "2. Músicas Licenciadas e Restrições Regionais" },
    { id: "incompatibilidade-codec-ios", title: "3. Codec de Áudio e Bug de Reprodução no iPhone" },
    { id: "como-baixar-com-som-original", title: "Como Baixar Reels Com Áudio Estéreo Sincronizado" },
    { id: "faq-sem-audio", title: "Perguntas Frequentes (FAQ)" },
  ],
  "download-reels-instagram-guide": [
    { id: "how-to-download-reels-1080p", title: "How Do You Download Reels from Instagram in 1080p Full HD?" },
    { id: "why-instagram-mutes-audio", title: "Why Does Instagram Mute Audio on Downloaded Reels and How Do You Fix It?" },
    { id: "technical-specs-bitrates-codecs", title: "Technical Video Specs: Bitrates, Codecs, and Resolution" },
    { id: "is-it-safe-to-use-downloaders", title: "Is It Safe to Use Instagram Reel Downloaders?" },
    { id: "legal-rules-copyright-fair-use", title: "What Are the Legal Rules for Downloading and Reposting Instagram Reels?" },
    { id: "iphone-android-file-management", title: "Step-by-Step Guide for iPhone and Android File Management" },
    { id: "frequently-asked-questions", title: "Frequently Asked Questions (FAQ)" },
  ],
  "como-organizar-e-arquivar-reels-baixados": [
    { id: "por-que-organizar-reels", title: "Por Que Organizar Seus Reels Baixados É Essencial" },
    { id: "formula-nomenclatura-arquivos", title: "A Fórmula Perfeita de Nomenclatura para Vídeos" },
    { id: "estruturar-pastas-nuvem", title: "Como Estruturar Pastas no Computador e na Nuvem" },
    { id: "swipe-file-notion-airtable", title: "Como Criar um Swipe File no Notion ou Airtable" },
    { id: "organizacao-no-celular", title: "Organização no Celular: Separando no iPhone e Android" },
    { id: "estrategia-backup-321", title: "Estratégia de Backup 3-2-1 para Proteger Seus Arquivos" },
    { id: "duvidas-frequentes-organizacao", title: "Perguntas Frequentes (FAQ)" },
  ],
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
  "como-baixar-audio-reels-instagram-mp3": [
    { id: "como-funciona-extracao-audio", title: "Como Funciona a Extração do Áudio de Reels em MP3" },
    { id: "passo-a-passo-baixar-audio", title: "Passo a Passo Para Baixar o Áudio no Celular ou PC" },
    { id: "vantagens-arquivo-mp3", title: "Vantagens de Salvar Apenas o Áudio em MP3" },
    { id: "tabela-comparativa-audio", title: "Comparativo de Formatos e Bitrates de Áudio" },
    { id: "diretrizes-direitos-musicais", title: "Direitos Autorais e Uso de Trilhas Musicais" },
    { id: "duvidas-frequentes-audio", title: "Perguntas Frequentes (FAQ)" },
  ],
  "resolucao-dimensoes-reels-instagram-facebook-1080p": [
    { id: "resolucao-proporcao-ideal", title: "Qual é a Resolução e Proporção Ideal para Reels" },
    { id: "tabela-especificacoes-tecnicas", title: "Especificações Técnicas Completas" },
    { id: "safe-zone-dimensoes", title: "Safe Zone: Evite Cortes de Legendas e Botões" },
    { id: "bitrate-taxa-quadros", title: "Taxa de Quadros (FPS) e Bitrate Recomendados" },
    { id: "como-exportar-sem-perda", title: "Como Exportar Vídeos no Premiere, CapCut e DaVinci" },
    { id: "duvidas-frequentes-resolucao", title: "Perguntas Frequentes (FAQ)" },
  ],
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug && p.lang === "pt");

  if (!post) {
    notFound();
  }

  // Related posts (excluding current post, Portuguese only)
  const relatedPosts = blogPosts.filter((p) => p.lang === "pt" && p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "pt-BR",
    articleSection: post.category,
    isAccessibleForFree: true,
    ...(post.keywords ? { keywords: post.keywords.join(", ") } : {}),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".aeo-answer", "h1", "h2"],
    },
    author: {
      "@type": "Organization",
      name: post.author.name,
      url: "https://www.baixarreels.bond/sobre",
    },
    publisher: {
      "@type": "Organization",
      name: "BaixarReels",
      logo: {
        "@type": "ImageObject",
        url: "https://www.baixarreels.bond/logo-square.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.baixarreels.bond/pt/blog/${post.slug}`,
    },
  };

  const breadcrumbItems = [
    { name: "Início", url: "https://www.baixarreels.bond/pt" },
    { name: "Blog", url: "https://www.baixarreels.bond/pt/blog" },
    { name: post.title, url: `https://www.baixarreels.bond/pt/blog/${post.slug}` },
  ];

  const tocItems = postTocs[post.slug] || [];

  return (
    <article className="min-h-screen bg-black text-white selection:bg-lime selection:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BreadcrumbStructuredData items={breadcrumbItems} />

      {/* 1. HERO SECTION */}
      <header className="relative border-b border-[#1f1f23] overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
          {/* Top Navigation Row: Back Link + Meta Badges + Font Resizer */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <Link
              href="/pt/blog"
              className="min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0c0c0c] hover:bg-[#141417] border border-[#1f1f23] hover:border-lime/40 text-zinc-300 hover:text-white transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-lime group-hover:-translate-x-1 transition-transform" />
              <span>Todos os Artigos</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141417] text-zinc-200 border border-[#27272a]">
                <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                <span className="text-lime font-semibold">{post.category}</span>
              </span>
              <FontResizer targetSelector="article" />
            </div>
          </div>

          {/* Main Title & Lead (Full Width matching header, cover image, and author bar) */}
          <div className="w-full space-y-4">
            <h1 className="w-full text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              {post.title}
            </h1>

            <p className="w-full text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed font-normal">
              {post.description}
            </p>
          </div>

          {/* Author Byline & Social Actions Bar */}
          <div className="pt-6 border-t border-[#1f1f1f] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {/* Avatar Icon */}
              <div className="w-10 h-10 rounded-full bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-sm shadow-inner shrink-0">
                BR
              </div>
              <div className="space-y-0.5 text-xs">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <span>{post.author.name}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime" aria-label="Autor verificado" />
                </div>
                <div className="text-[11px] font-mono text-zinc-400 flex flex-wrap items-center gap-2">
                  <span>{post.author.role}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-zinc-400" />
                    <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  </span>
                  {post.updatedAt && post.updatedAt !== post.publishedAt && (
                    <>
                      <span>·</span>
                      <span className="text-zinc-300">
                        Atualizado: <time dateTime={post.updatedAt}>{post.updatedAt}</time>
                      </span>
                    </>
                  )}
                  <span>·</span>
                  <span className="flex items-center gap-1 text-lime">
                    <Clock className="w-3 h-3" />
                    {post.readingTime}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Share Buttons in Header */}
            <div className="shrink-0">
              <ShareButtons
                title={post.title}
                url={`https://www.baixarreels.bond/pt/blog/${post.slug}`}
              />
            </div>
          </div>

          {/* Framed Cover Image with Ambient Backlight */}
          <div className="relative pt-4">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none rounded-3xl" />
            <div className="rounded-3xl border border-[#1f1f1f] overflow-hidden aspect-[16/9] sm:aspect-[21/9] bg-zinc-950 relative shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImage}
                alt={post.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-black/90 text-[10px] sm:text-xs font-mono font-semibold text-lime border border-[#27272a] shadow-lg">
                GUIA OFICIAL · FULL HD 1080P
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. MAIN EDITORIAL CONTENT GRID (Asymmetric 12-Column Modern Layout) */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Left Column: Primary Reader Body (8 Cols) */}
            <main className="lg:col-span-8 space-y-12 min-w-0">
              {/* Mobile Table of Contents Accordion (Visible on small screens) */}
              {tocItems.length > 0 && (
                <div className="lg:hidden">
                  <TableOfContents items={tocItems} />
                </div>
              )}

              {/* Dynamic Post Content Component */}
              <div className="prose-container">
                <BlogPostContent slug={post.slug} />
              </div>

              {/* Bottom Social Share Bar */}
              <div className="p-6 rounded-3xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="text-sm font-bold text-white">
                    Gostou deste guia prático?
                  </div>
                  <div className="text-xs text-zinc-400">
                    Compartilhe com seus amigos e ajude outros criadores:
                  </div>
                </div>
                <ShareButtons
                  title={post.title}
                  url={`https://www.baixarreels.bond/pt/blog/${post.slug}`}
                />
              </div>

              {/* Author Bio Card (Google E-E-A-T Quality Signal) */}
              <div className="p-6 sm:p-7 rounded-3xl bg-[#0c0c0c] border border-[#1f1f1f] flex flex-col sm:flex-row gap-5 items-start shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-[#141414] border border-[#27272a] flex items-center justify-center text-lime font-mono font-bold text-lg shrink-0 shadow-inner">
                  BR
                </div>
                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-white font-mono">{post.author.name}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#141414] border border-[#27272a] text-lime font-mono">
                      {post.author.role}
                    </span>
                  </div>
                  <p className="text-zinc-400">
                    Nossa equipe é formada por engenheiros de software e especialistas em mídia social focados em construir utilitários web leves, seguros e em estrita conformidade com a privacidade digital. Saiba mais na nossa página de{" "}
                    <Link href="/sobre" className="text-lime hover:underline font-mono">
                      Quem Somos
                    </Link>.
                  </p>
                </div>
              </div>

              {/* Bottom Downloader Call-To-Action Console */}
              <div className="p-7 sm:p-9 rounded-3xl border border-[#1f1f23] bg-gradient-to-b from-[#0c0c0c] to-[#080808] space-y-6 shadow-2xl relative overflow-hidden">
                <div className="space-y-2 text-center sm:text-left relative z-10">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-lime">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Experimente agora mesmo</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">
                    Baixe qualquer Reel em Full HD 1080p
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
                    Cole a URL do Instagram ou Facebook abaixo. O arquivo MP4 original é processado e entregue em menos de 2 segundos.
                  </p>
                </div>

                <div className="relative z-10">
                  <Downloader placeholderText="Cole o link do Reel para baixar agora..." />
                </div>
              </div>
            </main>

            {/* Right Column: Sticky Interactive Sidebar (4 Cols, Desktop Only) */}
            <aside className="hidden lg:block lg:col-span-4 space-y-6 sticky top-24 self-start">
              {/* 1. Sticky Table of Contents Card */}
              {tocItems.length > 0 && (
                <div className="shadow-2xl">
                  <TableOfContents items={tocItems} />
                </div>
              )}

              {/* 2. Quick Test Mini Widget */}
              <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3.5 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono font-bold text-white flex items-center gap-2 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-lime" />
                    <span>Ferramenta Rápida</span>
                  </div>
                  <span className="text-[10px] font-mono text-lime bg-lime/10 px-2 py-0.5 rounded-full border border-lime/20">
                    GRÁTIS
                  </span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Deseja salvar um vídeo agora? Cole a URL direta abaixo:
                </p>
                <Link
                  href="/pt"
                  className="w-full h-10 rounded-xl bg-lime hover:bg-[#bbf758] text-black font-bold text-xs font-mono flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(167,244,50,0.2)] active:scale-98"
                >
                  <span>Abrir Baixador</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>

              {/* 3. Safety & Trust Highlights Card */}
              <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 shadow-xl text-xs font-mono">
                <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-lime" />
                  <span>Segurança Garantida</span>
                </div>
                <ul className="space-y-2 text-zinc-400 text-[11px]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>Sem pedidos de senha ou login</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>Sem marcas d&apos;água adicionadas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>Stream oficial da CDN Meta</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime" />
                    <span>Privacidade em conformidade LGPD</span>
                  </li>
                </ul>
              </div>

              {/* 4. Related Posts Link Box */}
              {relatedPosts.length > 0 && (
                <div className="p-5 rounded-2xl bg-[#0c0c0c] border border-[#1f1f1f] space-y-3 shadow-xl">
                  <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <Bookmark className="w-3.5 h-3.5 text-lime" />
                    <span>Mais Publicações</span>
                  </div>
                  <div className="space-y-3">
                    {relatedPosts.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/pt/blog/${rel.slug}`}
                        className="block p-3 rounded-xl bg-[#141414] hover:bg-[#1a1a1a] border border-[#27272a] hover:border-lime/40 transition-all space-y-1 group"
                      >
                        <div className="text-[10px] font-mono text-lime">
                          {rel.category} · {rel.readingTime}
                        </div>
                        <div className="text-xs font-semibold text-zinc-200 group-hover:text-white line-clamp-2 leading-snug">
                          {rel.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          {/* 3. RELATED POSTS DECK (Bottom of Page) */}
          {relatedPosts.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#1f1f1f] space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="text-xs font-mono uppercase tracking-wider text-lime">
                    Continue Lendo
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Artigos Recomendados
                  </h3>
                </div>
                <Link
                  href="/pt/blog"
                  className="hidden sm:inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-lime transition-colors"
                >
                  <span>Ver todos os artigos</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedPosts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/pt/blog/${item.slug}`}
                    className="group rounded-3xl border border-[#1f1f1f] bg-[#0c0c0c] hover:border-lime/40 transition-all overflow-hidden p-5 flex flex-col justify-between space-y-4 shadow-xl"
                  >
                    <div className="space-y-3">
                      <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-950 border border-[#1f1f1f]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-md text-[10px] font-mono text-lime border border-[#27272a]">
                          {item.category}
                        </div>
                      </div>

                      <div className="text-xs font-mono text-zinc-500 flex items-center gap-2">
                        <span>{item.publishedAt}</span>
                        <span>·</span>
                        <span>{item.readingTime}</span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-lime transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>

                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#1f1f1f] flex items-center justify-between text-xs font-mono font-semibold text-lime">
                      <span>Ler publicação</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
