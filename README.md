# BaixarReels — Baixador de Reels do Instagram e Facebook

> **Domínio de Produção:** [https://www.baixarreels.bond](https://www.baixarreels.bond)  
> **Idioma Principal:** Português do Brasil (pt-BR)  
> **Status:** Pronto para Produção (Fases 1 a 10 concluídas)

---

## 1. Visão Geral

O **BaixarReels** é uma aplicação web mobile-first, leve e de alta performance projetada para verificar a disponibilidade e realizar downloads de Reels públicos do **Instagram** e do **Facebook**.

### Princípios Fundamentais:
- **100% Gratuito e Sem Cadastro:** Sem login social, sem coleta de senhas e sem dados cadastrais.
- **Conformidade Legal & Integridade Técnica:** Opera exclusivamente com métodos autorizados para conteúdos públicos. Nunca tenta burlar DRM, perfis privados, autenticação de dois fatores ou proteções técnicas das plataformas.
- **Privacidade & Retenção Mínima:** Em conformidade com a LGPD (Lei 13.709/2018). Zero armazenamento permanente de vídeos; links temporários expiram em menos de 1 hora.
- **SEO Especializado em Português:** Metadados estruturados (Schema.org `WebApplication` e `FAQPage`), rotas canônicas e URLs amigáveis.

---

## 2. Stack Tecnológica

| Camada | Tecnologia | Finalidade |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router) + React 19 | Renderização híbrida (SSG/SSR), rotas de API |
| **Linguagem** | TypeScript 5 | Tipagem estrita de ponta a ponta |
| **Estilização** | Tailwind CSS v4 | Design system com tokens do blueprint |
| **Ícones** | Lucide React + Vetores SVG customizados | Interface visual acessível |
| **Banco de Dados** | PostgreSQL + Prisma ORM (v6.4.1) | Registro de jobs, plataformas, erros operacionais e denúncias |
| **Rate Limiting** | Upstash Redis (com fallback em memória) | Proteção ativa contra abuso e DoS |
| **Segurança** | Algoritmos SHA-256 e validação SSRF | Bloqueio de IP privado, loopback e metadados de nuvem |

---

## 3. Arquitetura de Rotas

### Páginas Públicas:
- `/`: Baixador universal (detecta automaticamente Instagram ou Facebook).
- `/instagram`: Baixador dedicado para Reels do Instagram (`/reel/`, `/reels/`).
- `/facebook`: Baixador dedicado para Reels do Facebook (`/reel/`, `/share/r/`, `fb.watch`).
- `/como-baixar-reels-do-instagram`: Guia detalhado passo a passo (Android, iPhone e PC).
- `/como-baixar-reels-do-facebook`: Guia para Facebook Reels e links móveis.
- `/privacidade`: Política de privacidade em conformidade com a LGPD.
- `/termos`: Termos de uso e isenção de responsabilidade Meta.
- `/copyright`: Procedimento formal Notice-and-Takedown (DMCA) para titulares de direitos.
- `/contato`: Formulário de suporte, relato de bugs e denúncias de conteúdo.
- `/sitemap.xml` & `/robots.txt`: Índices técnicos para rastreadores de busca.

### Endpoints da API (v1):
- `POST /api/v1/resolve`: Validação de URL, verificação SSRF, rate limiting e resolução de opções de vídeo.
- `GET /api/v1/jobs/:id`: Consulta do status do job e metadados seguros.
- `GET /api/v1/jobs/:id/download`: Entrega de arquivo com header `Content-Disposition`.
- `GET /api/v1/health`: Verificação de integridade operacional do sistema e banco de dados.
- `POST /api/v1/feedback`: Registro de feedback de usuários.
- `POST /api/v1/report`: Registro de notificações formais de violação de direitos autorais.

---

## 4. Variáveis de Ambiente

Configure o arquivo `.env.local` a partir de `.env.example`:

```bash
# Ambiente
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://www.baixarreels.bond

# Banco de Dados PostgreSQL
DATABASE_URL="postgresql://usuario:senha@host:5432/baixarreels?schema=public"

# Upstash Redis (Opcional - utiliza fallback automático em memória se vazio)
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""

# Provedores de Vídeo (Chaves mantidas apenas no servidor)
INSTAGRAM_PROVIDER_API_KEY=""
FACEBOOK_PROVIDER_API_KEY=""
RAPIDAPI_KEY=""
```

---

## 5. Comandos de Desenvolvimento e Produção

```bash
# Instalar dependências
npm install

# Gerar cliente do Prisma
npx prisma generate

# Executar suíte de testes de validação e segurança
npx tsx src/lib/validation.test.ts

# Iniciar servidor de desenvolvimento
npm run dev

# Compilar para produção
npm run build

# Iniciar servidor de produção
npm start
```

---

## 6. Procedimento de Deploy (Vercel & Cloudflare)

1. **Repositório Git:** Conecte o repositório ao dashboard da [Vercel](https://vercel.com).
2. **Configuração de Domínio:** Aponte o domínio `baixarreels.bond` para a Vercel via Cloudflare DNS com proxy ativo (nuvem laranja) e SSL/TLS em modo *Full (Strict)*.
3. **Variáveis na Vercel:** Insira as chaves de banco de dados (`DATABASE_URL`) e Redis nas configurações do projeto.
4. **Prisma Migrate:** Execute `npx prisma db push` ou `npx prisma migrate deploy` no banco PostgreSQL de produção.
