export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  metaTitle?: string;
  metaDescription?: string;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  category: string;
  readingTime: string;
  coverImage: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "como-baixar-reels-do-instagram-e-facebook",
    title: "Baixar Reels: O Guia Definitivo para Salvar Vídeos em 1080p sem Marca d'Água",
    metaTitle: "Como Baixar Reels do Instagram e Facebook em 1080p",
    metaDescription:
      "Aprenda como baixar Reels do Instagram e Facebook em 1080p Full HD sem marca d'água. Salve vídeos MP4 com áudio original no celular ou PC.",
    description:
      "Aprenda como baixar Reels do Instagram e Facebook no iPhone, Android e PC com qualidade máxima original e áudio sincronizado. Sem aplicativos arriscados e sem perder tempo.",
    publishedAt: "2026-11-06",
    updatedAt: "2026-11-06",
    author: {
      name: "Equipe BaixarReels",
      role: "Especialistas em Mídia Digital",
    },
    category: "Tutoriais & Mídia",
    readingTime: "8 min de leitura",
    coverImage:
      "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80",
    featured: true,
  },
  {
    slug: "melhores-ferramentas-para-baixar-reels-online",
    title: "5 Melhores Formas de Baixar Reels Online com Segurança em 2026",
    metaTitle: "5 Melhores Formas de Baixar Reels Online Grátis 2026",
    metaDescription:
      "Conheça as melhores ferramentas para baixar Reels online com segurança e sem vírus. Compare sites web, atalhos do iOS e opções nativas em 2026.",
    description:
      "Comparativo prático entre os principais métodos para salvar vídeos curtos: sites online, atalhos do iOS e recursos nativos. Saiba como evitar malwares e anúncios chatos.",
    publishedAt: "2026-11-04",
    updatedAt: "2026-11-05",
    author: {
      name: "Equipe BaixarReels",
      role: "Laboratório de Software",
    },
    category: "Comparativos",
    readingTime: "6 min de leitura",
    coverImage:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
  },
];

