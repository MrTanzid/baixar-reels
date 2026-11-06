# BaixarReels — Baixador de Reels do Instagram e Facebook

> **Domínio de Produção:** [https://www.baixarreels.bond](https://www.baixarreels.bond)  
> **Idioma Principal:** Português do Brasil (pt-BR)  
> **Status:** Pronto para Produção (Auditado e Otimizado para Mobile & SEO)

---

## 1. Visão Geral

O **BaixarReels** é uma aplicação web mobile-first, ultrarrápida e com design escuro de alto padrão, inspirada no ecossistema de ferramentas de alta performance do [ttech.bond](https://ttech.bond). Desenvolvida especificamente para o público brasileiro e internacional, a plataforma permite baixar Reels públicos do **Instagram** e do **Facebook** diretamente em formato MP4 Full HD (1080p) sem marca d'água e com áudio estéreo original sincronizado.

### Princípios Fundamentais:
- **100% Gratuito e Sem Cadastro:** Sem login social, sem coleta de senhas e sem dados cadastrais.
- **Conformidade Legal & Integridade Técnica:** Opera exclusivamente com métodos autorizados para conteúdos públicos. Nunca tenta burlar DRM, perfis privados, autenticação de dois fatores ou proteções técnicas das plataformas.
- **Privacidade & Retenção Mínima:** Em conformidade com a LGPD (Lei 13.709/2018). Zero armazenamento permanente de vídeos; links temporários expiram em menos de 1 hora.
- **SEO & AI Engine Optimization:** Estrutura otimizada para Google Search e mecanismos de resposta por IA (Google AI Overviews, Perplexity, ChatGPT), com Schemas JSON-LD completos e arquivos `llms.txt`.
- **Experiência Mobile Suave:** Desenvolvido especialmente para telas pequenas de smartphones com gestos táteis, dock de navegação ergonômico e animações físicas a 60/120 fps.

---

## 2. Stack Tecnológica

| Camada | Tecnologia | Finalidade |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) + React 19 | Renderização híbrida (SSG/SSR/PPR), rotas de API |
| **Linguagem** | TypeScript 5 | Tipagem estrita de ponta a ponta sem tipos `any` |
| **Estilização** | Tailwind CSS v4 | Design system com tema dark `#000000`, sotaque `#a7f432` e grid dot |
| **Animações** | Motion (`motion/react`) | Animações físicas com molas (*spring physics*), sem perda de quadros |
| **Ícones** | Lucide React + Vetores SVG customizados | Interface visual consistente e leve |
| **Banco de Dados** | PostgreSQL + Prisma ORM (v6.4.1) | Registro de jobs, plataformas, telemetria e denúncias |
| **Rate Limiting** | Upstash Redis (com fallback em memória) | Proteção ativa contra abuso e requisições repetitivas |
| **Segurança** | Algoritmos SHA-256 e validação SSRF | Bloqueio de IP privado, loopback e metadados de nuvem |

---

## 3. Arquitetura de Rotas e Páginas

### Ferramentas & Páginas Principais:
- `/`: Baixador universal inteligente (detecta automaticamente Instagram ou Facebook).
- `/instagram`: Baixador dedicado para Reels do Instagram (`/reel/`, `/reels/`).
- `/facebook`: Baixador dedicado para Reels e vídeos do Facebook (`/reel/`, `/share/r/`, `fb.watch`).
- `/como-baixar-reels-do-instagram`: Guia ilustrado passo a passo (Android, iPhone e PC).
- `/como-baixar-reels-do-facebook`: Guia dedicado para salvar vídeos do Facebook.

### Seção Editorial & Blog:
- `/blog`: Hub de artigos técnicos, análises de ferramentas e guias de produção de vídeo.
- `/blog/como-baixar-reels-do-instagram-e-facebook`: Guia aprofundado com técnicas de extração direta, tabelas interativas e perguntas frequentes.
- `/blog/melhores-ferramentas-para-baixar-reels-online`: Comparativo detalhado das 5 principais opções de download no mercado em 2026.

### Páginas Institucionais & Conformidade (E-E-A-T & Google AdSense):
- `/sobre`: Quem somos, história do projeto, missão e arquitetura técnica sem armazenamento.
- `/aviso-legal`: Isenção de responsabilidade e declaração formal de não afiliação à Meta Platforms.
- `/politica-de-cookies`: Diretrizes claras sobre cookies técnicos e medição agregada (LGPD).
- `/privacidade`: Política de privacidade em estrita conformidade com a Lei 13.709/2018.
- `/termos`: Termos de uso e diretrizes para utilização responsável.
- `/copyright`: Procedimento formal Notice-and-Takedown (DMCA) para titulares de direitos.
- `/contato`: Suporte técnico, relato de bugs em links e parcerias.

### Arquivos Técnicos para Indexação e IAs:
- `/sitemap.xml`: Mapa dinâmico de todas as 28 rotas com prioridades e frequência de atualização.
- `/robots.txt`: Regras para Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot e PerplexityBot.
- `/manifest.webmanifest`: Manifesto PWA para instalação como Web App na tela inicial.
- `/llms.txt` & `/llms-full.txt`: Documentação padronizada no formato `llmstxt.org` para assistentes de IA.
- `/opengraph-image`: Geração dinâmica de cartões sociais em alta definição (1200x630px).

---

## 4. Funcionalidades Mobile-First em Destaque

1. **Top Button Flutuante:** Botão de rolagem suave para o topo com animação de mola ao ultrapassar 300px de scroll.
2. **Reading Progress Bar:** Barra de progresso de leitura acelerada por GPU (`scaleX`) no topo da tela.
3. **Interactive Tables:** Tabelas com busca instantânea, ordenação de colunas e alternador para **Cards Móveis Verticais** em celulares estreitos.
4. **Share Buttons:** Integração com a **Web Share API nativa** do celular, compartilhamento direto no WhatsApp, X (Twitter) e cópia de link com confirmação visual.
5. **Table of Contents (Sumário Dinâmico):** Sumário retrátil em smartphones e fixo no desktop, com rastreamento de seção em tempo real (`IntersectionObserver`).
6. **Mobile Thumb Dock:** Barra de navegação flutuante na parte inferior para uso ergonômico com uma mão.
7. **Botão "Colar Link":** Leitura com 1 toque da área de transferência com retorno tátil (*haptic feedback*).
8. **Ajustador de Tamanho de Fonte (A / A+ / A++):** Personalização do tamanho do texto nos artigos.
9. **Detecção Offline:** Alerta imediato e elegante caso a conexão caia.
10. **Touch Performance:** `touch-action: manipulation` e eliminação de atrasos de toque duplo em navegadores móveis.

---

## 5. Endpoints da API (v1)

- `POST /api/v1/resolve`: Validação de link, checagem SSRF, rate limiting e resolução do fluxo MP4.
- `GET /api/v1/jobs/:id`: Consulta do status do job e metadados seguros.
- `GET /api/v1/jobs/:id/download`: Entrega direta do arquivo de vídeo.
- `GET /api/v1/health`: Verificação de integridade operacional do sistema e banco de dados.
- `POST /api/v1/feedback`: Registro de mensagens de suporte e sugestões de usuários.
- `POST /api/v1/report`: Registro formal de notificações de direitos autorais / DMCA.

---

## 6. Variáveis de Ambiente

Crie o arquivo `.env.local` tomando como base o arquivo `.env.example`:

```bash
# Ambiente
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://www.baixarreels.bond

# Banco de Dados PostgreSQL (Neon, Supabase ou local)
DATABASE_URL="postgresql://usuario:senha@host:5432/baixarreels?schema=public"

# Upstash Redis (Opcional - utiliza fallback automático em memória)
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""

# Verificação do Google Search Console (Opcional)
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=""
```

---

## 7. Comandos de Desenvolvimento e Produção

```bash
# 1. Instalar dependências
npm install

# 2. Gerar cliente do Prisma
npx prisma generate

# 3. Executar validação de linter (0 erros, 0 avisos)
npm run lint

# 4. Iniciar servidor de desenvolvimento
npm run dev

# 5. Compilar todas as 28 rotas para produção
npm run build

# 6. Iniciar servidor em modo de produção
npm run start
```

---

## 8. Licença e Isenção Legal

Este projeto é desenvolvido e mantido de forma independente por sua equipe de engenharia. O BaixarReels não possui afiliação, endosso ou patrocínio da Meta Platforms, Inc., do Instagram ou do Facebook. Todas as marcas nominativas pertencem aos seus respectivos proprietários e são utilizadas exclusivamente para fins descritivos.
