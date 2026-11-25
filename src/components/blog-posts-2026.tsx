import React from "react";
import Link from "next/link";
import { FAQStructuredData } from "@/components/structured-data";

// =========================================================================
// PT 1: POR QUE NÃO CONSIGO BAIXAR REELS DO INSTAGRAM?
// =========================================================================
export function PorQueNaoConsigoBaixarPost() {
  const faqItems = [
    {
      question: "Por que a opção 'Baixar' sumiu de alguns Reels no Instagram?",
      answer:
        "O Instagram permite que cada criador desative o botão nativo de download nas configurações avançadas da publicação. Quando o autor desabilita o recurso ou o perfil é privado, o botão não aparece no menu Compartilhar.",
    },
    {
      question: "É possível baixar Reels de uma conta privada do Instagram?",
      answer:
        "Não. Contas privadas exigem autenticação autorizada do seguidor e criptografam o acesso à mídia. Ferramentas seguras e legítimas como o BaixarReels processam exclusivamente Reels públicos.",
    },
    {
      question: "Por que o link /share/ ou de perfil dá erro no baixador?",
      answer:
        "Para baixar um Reel, é necessário copiar o permalink direto da publicação (no formato instagram.com/reel/... ou /reels/...). URLs de perfil, feed inicial ou /explore/ não apontam para um vídeo específico.",
    },
    {
      question: "Quando salvo pelo app do Instagram o vídeo vem com marca d'água?",
      answer:
        "Sim. O download nativo dentro do aplicativo do Instagram insere o logotipo do Instagram e o @nome_do_perfil no vídeo. Baixando o arquivo MP4 direto da publicação pública pelo navegador, o vídeo permanece 100% limpo.",
    },
  ];

  return (
    <div className="mt-8 space-y-12 text-zinc-300 leading-relaxed text-sm sm:text-base">
      <FAQStructuredData items={faqItems} inLanguage="pt-BR" />

      <section id="motivos-principais" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Por Que Não Consigo Baixar Reels do Instagram?
        </h2>
        <div className="aeo-answer p-5 rounded-2xl bg-[#0c0c0c] border-l-4 border-l-lime border border-[#1f1f1f] text-zinc-200">
          <p className="font-medium leading-relaxed">
            Você não consegue baixar um Reel do Instagram por 6 motivos principais: conta privada, download nativo desativado pelo criador, link copiado incorretamente (perfil ou /explore/), vídeo removido ou com restrição de idade, bloqueio por VPN corporativa ou cache expirado na CDN da Meta.
          </p>
        </div>
        <p>
          Desde as mudanças de privacidade da Meta entre 2024 e 2026, o botão oficial de download dentro do app do Instagram passou a ser opcional para criadores. Além disso, links encurtados ou restrições regionais impedem que ferramentas antigas localizem o fluxo MP4 original.
        </p>
      </section>

      <section id="tabela-diagnostico" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Tabela Rápida de Diagnóstico e Solução
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#141414] text-zinc-300 font-mono border-b border-[#1f1f1f]">
              <tr>
                <th className="p-3.5">Sintoma / Erro</th>
                <th className="p-3.5">Causa Real</th>
                <th className="p-3.5 text-lime">Como Resolver</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f1f1f]">
              <tr>
                <td className="p-3.5 font-medium text-white">Botão Baixar não aparece no app</td>
                <td className="p-3.5 text-zinc-400">Criador desativou download nativo</td>
                <td className="p-3.5 text-zinc-200">Copie o link público e use o BaixarReels</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">Erro: Perfil privado ou indisponível</td>
                <td className="p-3.5 text-zinc-400">Conta fechada (cadeado)</td>
                <td className="p-3.5 text-zinc-200">Apenas conteúdos públicos podem ser baixados</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">URL inválida ou não reconhecida</td>
                <td className="p-3.5 text-zinc-400">Link do perfil em vez do Reel</td>
                <td className="p-3.5 text-zinc-200">Abra o vídeo, toque em Compartilhar &rarr; Copiar link</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">Download trava ou link expira</td>
                <td className="p-3.5 text-zinc-400">Token temporário da CDN venceu</td>
                <td className="p-3.5 text-zinc-200">Cole a URL novamente e clique imediatamente</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">Vídeo baixou mas sem som</td>
                <td className="p-3.5 text-zinc-400">Stream DASH sem trilha AAC</td>
                <td className="p-3.5 text-zinc-200">Veja o guia de correção de áudio</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="seis-motivos-detalhados" className="space-y-6 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Os 6 Motivos Detalhados e O Que Fazer em Cada Caso
        </h2>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            1. O criador desabilitou o download nativo no Instagram
          </h3>
          <p>
            Mesmo em perfis públicos, o Instagram permite ocultar o botão &quot;Baixar&quot; para evitar downloads com marca d&apos;água dentro do aplicativo. Se o Reel for público, você pode copiar a URL (`Compartilhar &rarr; Copiar link`) e colar no{" "}
            <Link href="/instagram" className="text-lime underline hover:text-[#bbf758]">
              baixador de Reels do Instagram
            </Link>{" "}
            para salvar o MP4 em 1080p diretamente pelo navegador.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            2. A conta é privada ou exige login (+18 / conteúdo restrito)
          </h3>
          <p>
            Publicações de contas fechadas ou restritas por faixa etária só ficam visíveis após autenticação no Instagram. Respeitando a LGPD e a privacidade, o BaixarReels nunca pede sua senha e não acessa mídias privadas.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            3. Link copiado da aba errada (/stories/, /explore/ ou perfil)
          </h3>
          <p>
            Verifique se a URL contém <code>/reel/</code>, <code>/reels/</code> ou <code>/p/</code>. Links copiados da página inicial do perfil (<code>instagram.com/usuario/</code>) não identificam qual vídeo você quer baixar.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            4. Navegador interno do aplicativo bloqueando downloads
          </h3>
          <p>
            Se você abriu um link dentro do navegador embutido do WhatsApp, Telegram ou Instagram, o download de arquivos <code>.mp4</code> costuma ser bloqueado. Toque nos três pontos e escolha <strong>Abrir no Safari</strong> (iPhone) ou <strong>Abrir no Chrome</strong> (Android).
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            5. Falta de espaço ou pasta errada no iPhone (App Arquivos)
          </h3>
          <p>
            No iOS, o Safari salva vídeos na pasta <em>Downloads</em> do app <strong>Arquivos</strong>, e não diretamente no rolo da câmera. Abra o download, toque em <strong>Compartilhar &rarr; Salvar Vídeo</strong> para enviar para a galeria Fotos.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-base sm:text-lg font-bold text-white">
            6. Bloqueio de VPN ou rede corporativa
          </h3>
          <p>
            IPs de VPNs comerciais frequentemente sofrem limitação temporária da CDN da Meta. Desative a VPN por 10 segundos ou alterne do Wi-Fi corporativo para o 4G/5G antes de colar o link novamente. Se o problema for som mudo, confira nosso guia sobre{" "}
            <Link
              href="/blog/por-que-reels-baixado-fica-sem-audio-como-resolver"
              className="text-lime underline hover:text-[#bbf758]"
            >
              por que o Reels baixado fica sem áudio
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="faq-nao-consigo" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Perguntas Frequentes (FAQ)
        </h2>
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {faqItems.map((item) => (
            <div key={item.question} className="py-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">{item.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// EN 1: INSTAGRAM REEL DOWNLOAD BUTTON MISSING? 6 REASONS & FIXES
// =========================================================================
export function EnButtonMissingPost() {
  const faqItems = [
    {
      question: "Why is there no Download button on someone else's Instagram Reel?",
      answer:
        "Instagram lets public creators toggle off native downloads in Reel settings. When disabled—or when an account is private—the in-app Download option disappears from the Share sheet.",
    },
    {
      question: "Can I download Reels from a private Instagram account?",
      answer:
        "No. Private profiles protect media behind account authentication. Privacy-respecting tools like BaixarReels only resolve publicly accessible Reels and never ask for your password.",
    },
    {
      question: "Why did my iPhone download the MP4 to Files instead of Photos?",
      answer:
        "Safari on iOS saves MP4 files to the Downloads folder inside the Apple Files app by default. Open the video in Safari Downloads or Files, tap Share, and select 'Save Video' to move it to Photos.",
    },
  ];

  return (
    <div className="mt-8 space-y-12 text-zinc-300 leading-relaxed text-sm sm:text-base">
      <FAQStructuredData items={faqItems} inLanguage="en" />

      <section id="missing-button-summary" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Why Is the Instagram Reel Download Button Missing?
        </h2>
        <div className="aeo-answer p-5 rounded-2xl bg-[#0c0c0c] border-l-4 border-l-lime border border-[#1f1f1f] text-zinc-200">
          <p className="font-medium leading-relaxed">
            The Instagram Reel Download button goes missing for 6 main reasons: the creator disabled native downloads, the account is private, age/regional restrictions apply, you copied a profile link instead of a /reel/ permalink, an in-app browser blocked the file, or your VPN triggered Meta rate limits.
          </p>
        </div>
        <p>
          Even when Instagram hides the native save button—or stamps a creator watermark over the video when enabled—public Reels remain accessible via direct web links without logging in.
        </p>
      </section>

      <section id="quick-diagnostic-table" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Troubleshooting Matrix: Error vs. Exact Fix
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[#1f1f1f] bg-[#0c0c0c]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#141414] text-zinc-300 font-mono border-b border-[#1f1f1f]">
              <tr>
                <th className="p-3.5">Symptom</th>
                <th className="p-3.5">Cause</th>
                <th className="p-3.5 text-lime">Exact Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1f1f1f]">
              <tr>
                <td className="p-3.5 font-medium text-white">No Download icon in Share menu</td>
                <td className="p-3.5 text-zinc-400">Creator toggled off native downloads</td>
                <td className="p-3.5 text-zinc-200">Copy Link and paste into BaixarReels</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">Video unavailable / private error</td>
                <td className="p-3.5 text-zinc-400">Private profile or deleted Reel</td>
                <td className="p-3.5 text-zinc-200">Only public posts can be downloaded</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">Invalid URL error</td>
                <td className="p-3.5 text-zinc-400">Copied profile URL instead of /reel/</td>
                <td className="p-3.5 text-zinc-200">Tap Share &rarr; Copy Link on the video itself</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">Download fails inside WhatsApp/IG</td>
                <td className="p-3.5 text-zinc-400">Restricted in-app webview</td>
                <td className="p-3.5 text-zinc-200">Open in Safari (iOS) or Chrome (Android)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-medium text-white">MP4 has no audio</td>
                <td className="p-3.5 text-zinc-400">Video-only DASH stream or silent mode</td>
                <td className="p-3.5 text-zinc-200">Use muxed extractor + check iOS mute switch</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="six-reasons-explained" className="space-y-5 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How to Save Public Reels Cleanly in 1080p MP4
        </h2>
        <ol className="list-decimal pl-6 space-y-2.5 text-zinc-300">
          <li>Open the public Reel in the Instagram app or desktop browser.</li>
          <li>Tap the <strong>Share</strong> icon and choose <strong>Copy Link</strong> (verify it includes <code>/reel/</code> or <code>/reels/</code>).</li>
          <li>
            Open{" "}
            <Link href="/en/instagram" className="text-lime underline hover:text-[#bbf758]">
              BaixarReels Instagram Downloader
            </Link>{" "}
            in Safari or Chrome, paste the link, and tap Download Video (MP4).
          </li>
          <li>On iPhone, tap the Safari downloads icon, open the video, and select <strong>Share &rarr; Save Video</strong> to place it in your Camera Roll.</li>
        </ol>
        <p>
          If your saved clip plays without sound, follow our step-by-step{" "}
          <Link
            href="/en/blog/why-downloaded-instagram-reels-have-no-audio"
            className="text-lime underline hover:text-[#bbf758]"
          >
            Instagram Reel muted audio fix guide
          </Link>
          .
        </p>
      </section>

      <section id="faq-missing-button" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {faqItems.map((item) => (
            <div key={item.question} className="py-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">{item.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// PT 2: COMO BAIXAR CAPA (THUMBNAIL) DE REELS DO INSTAGRAM EM HD JPG
// =========================================================================
export function ComoBaixarCapaReelsPost() {
  const faqItems = [
    {
      question: "Qual é a diferença entre tirar print e baixar a capa original do Reel?",
      answer:
        "O print de tela captura botões de curtida, legendas, barra de status e reduz a nitidez pela resolução da tela. Baixar a capa em JPG entrega a imagem limpa diretamente da CDN, sem ícones da interface.",
    },
    {
      question: "Qual o tamanho e formato da capa de Reels baixada?",
      answer:
        "A imagem é entregue no formato universal JPG na proporção vertical original definida pelo criador (geralmente 9:16 até 1080×1920 px ou miniatura HD de alta nitidez).",
    },
    {
      question: "Consigo baixar a capa tanto de Reels do Instagram quanto do Facebook?",
      answer:
        "Sim. Sempre que o Instagram ou Facebook disponibiliza a miniatura pública da publicação, o botão 'Capa (JPG)' aparece automaticamente ao lado do download em MP4.",
    },
  ];

  return (
    <div className="mt-8 space-y-12 text-zinc-300 leading-relaxed text-sm sm:text-base">
      <FAQStructuredData items={faqItems} inLanguage="pt-BR" />

      <section id="capa-resposta-direta" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Como Baixar a Capa (Thumbnail) de um Reel em HD JPG?
        </h2>
        <div className="aeo-answer p-5 rounded-2xl bg-[#0c0c0c] border-l-4 border-l-lime border border-[#1f1f1f] text-zinc-200">
          <p className="font-medium leading-relaxed">
            Para baixar a capa (thumbnail) de um Reel do Instagram ou Facebook sem botões na tela, copie o link da publicação pública, cole no BaixarReels e clique no botão &quot;Capa (JPG)&quot; exibido logo abaixo da pré-visualização para salvar o arquivo original em JPG direto no celular ou PC.
          </p>
        </div>
        <p>
          Designers, social media managers e criadores frequentemente precisam analisar referências de capas de Reels ou recuperar uma thumbnail própria que foi perdida. Evitar capturas de tela mantém a tipografia nítida e elimina cortes manuais.
        </p>
      </section>

      <section id="passo-a-passo-capa" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Passo a Passo Para Extrair a Thumbnail Limpa em 3 Cliques
        </h2>
        <ol className="list-decimal pl-6 space-y-2.5 text-zinc-300">
          <li>No Instagram ou Facebook, abra o Reel público, toque em <strong>Compartilhar</strong> e selecione <strong>Copiar link</strong>.</li>
          <li>
            Acesse a ferramenta principal do{" "}
            <Link href="/" className="text-lime underline hover:text-[#bbf758]">
              BaixarReels
            </Link>{" "}
            (ou a página dedicada de{" "}
            <Link href="/instagram" className="text-lime underline hover:text-[#bbf758]">
              Instagram Reels
            </Link>
            ) e cole a URL.
          </li>
          <li>Quando o cartão de pré-visualização carregar, clique em <strong>Capa (JPG)</strong> ao lado do botão de vídeo MP4. Você também pode clicar no ícone <strong>Copiar</strong> para salvar a legenda original.</li>
        </ol>
      </section>

      <section id="dicas-safe-zone-capa" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Boas Práticas Para Capas de Reels (Grid 3:4 e Feed 9:16)
        </h2>
        <p>
          No grid do perfil do Instagram, as capas verticais 9:16 (1080×1920 px) sofrem recorte centralizado para 3:4 (1080×1440 px) ou 1:1. Mantenha títulos e rostos dentro da área segura central de 1080×1350 px — confira todos os valores no nosso guia completo de{" "}
          <Link
            href="/blog/resolucao-dimensoes-reels-instagram-facebook-1080p"
            className="text-lime underline hover:text-[#bbf758]"
          >
            resolução e dimensões ideais para Reels
          </Link>
          .
        </p>
      </section>

      <section id="faq-capa" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Perguntas Frequentes (FAQ)
        </h2>
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {faqItems.map((item) => (
            <div key={item.question} className="py-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">{item.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// EN 2: HOW TO DOWNLOAD INSTAGRAM REEL COVER PHOTO & THUMBNAIL IN HD JPG
// =========================================================================
export function EnDownloadCoverPost() {
  const faqItems = [
    {
      question: "Why is downloading the Reel cover JPG better than taking a screenshot?",
      answer:
        "Screenshots bake in Instagram UI overlays (likes, comments, caption bar, battery icons) and downsample the image to your display size. Direct extraction downloads the clean JPG cover straight from Meta CDN.",
    },
    {
      question: "Does BaixarReels also let me copy the Reel caption?",
      answer:
        "Yes. Whenever the platform exposes the public title or caption metadata, a one-click Copy button appears right next to the title inside the result preview card.",
    },
    {
      question: "Can I extract cover thumbnails from Facebook Reels too?",
      answer:
        "Yes. Any public Facebook Reel or Watch video with an available preview thumbnail displays the Cover (JPG) download button automatically.",
    },
  ];

  return (
    <div className="mt-8 space-y-12 text-zinc-300 leading-relaxed text-sm sm:text-base">
      <FAQStructuredData items={faqItems} inLanguage="en" />

      <section id="cover-direct-answer" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How Do You Download an Instagram Reel Cover Photo in HD?
        </h2>
        <div className="aeo-answer p-5 rounded-2xl bg-[#0c0c0c] border-l-4 border-l-lime border border-[#1f1f1f] text-zinc-200">
          <p className="font-medium leading-relaxed">
            To download an Instagram or Facebook Reel cover photo without taking a screenshot, copy the public Reel URL, paste it into BaixarReels, and click the &quot;Cover (JPG)&quot; button next to the MP4 download button to save the clean thumbnail directly to your device.
          </p>
        </div>
        <p>
          Whether you are archiving your own creative assets, building a moodboard, or restoring a lost thumbnail image, pulling the direct JPG file preserves sharpness and avoids cropping out interface buttons.
        </p>
      </section>

      <section id="cover-steps" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          3-Step Guide to Saving Clean Reel Thumbnails
        </h2>
        <ol className="list-decimal pl-6 space-y-2.5 text-zinc-300">
          <li>Open the public Reel on Instagram or Facebook, tap <strong>Share</strong>, and select <strong>Copy Link</strong>.</li>
          <li>
            Visit{" "}
            <Link href="/en" className="text-lime underline hover:text-[#bbf758]">
              BaixarReels English
            </Link>{" "}
            or our{" "}
            <Link href="/en/instagram" className="text-lime underline hover:text-[#bbf758]">
              Instagram Reel Downloader
            </Link>{" "}
            and paste the link.
          </li>
          <li>Click <strong>Cover (JPG)</strong> to download the thumbnail image, or <strong>Download Video (MP4)</strong> to save the full 1080p clip.</li>
        </ol>
      </section>

      <section id="faq-cover" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {faqItems.map((item) => (
            <div key={item.question} className="py-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">{item.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// PT 3: COMO BAIXAR REELS E VÍDEOS DO FACEBOOK (/share/r/, /watch E fb.watch)
// =========================================================================
export function ComoBaixarFacebookLinksPost() {
  const faqItems = [
    {
      question: "Por que links facebook.com/share/r/ falham em muitos sites?",
      answer:
        "O aplicativo móvel do Facebook gera links curtos de redirecionamento no formato /share/r/ e /share/v/ que não contêm o ID numérico direto do vídeo. O BaixarReels resolve esses redirecionamentos públicos automaticamente antes de buscar o MP4.",
    },
    {
      question: "Qual a diferença entre baixar em HD e SD no Facebook?",
      answer:
        "A versão HD entrega 720p ou 1080p Full HD com maior nitidez para telas grandes e edição, enquanto a versão SD (360p/480p) gera arquivos bem menores para economizar dados móveis ou enviar rápido no WhatsApp.",
    },
    {
      question: "Consigo baixar vídeos de grupos privados do Facebook?",
      answer:
        "Não. Vídeos postados em grupos fechados ou com visibilidade 'Apenas amigos' são bloqueados por privacidade. Apenas publicações definidas como Públicas funcionam.",
    },
  ];

  return (
    <div className="mt-8 space-y-12 text-zinc-300 leading-relaxed text-sm sm:text-base">
      <FAQStructuredData items={faqItems} inLanguage="pt-BR" />

      <section id="fb-links-resposta" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Como Baixar Vídeos e Reels do Facebook (/share/r/, /watch e fb.watch)?
        </h2>
        <div className="aeo-answer p-5 rounded-2xl bg-[#0c0c0c] border-l-4 border-l-lime border border-[#1f1f1f] text-zinc-200">
          <p className="font-medium leading-relaxed">
            Para baixar qualquer vídeo ou Reel público do Facebook—incluindo links móveis /share/r/, links curtos fb.watch e URLs /watch/?v=—copie o endereço no botão Compartilhar, cole na página de Facebook do BaixarReels e escolha entre download em HD (720p/1080p) ou SD (480p) em MP4.
          </p>
        </div>
        <p>
          O Facebook usa pelo menos cinco formatos diferentes de URL dependendo se você está no aplicativo Android, no iPhone ou no navegador do computador. Muitos baixadores quebram quando recebem links do tipo <code>/share/r/</code> ou removem o parâmetro <code>?v=</code> de vídeos do Facebook Watch.
        </p>
      </section>

      <section id="formatos-aceitos-fb" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          5 Formatos de Link do Facebook Aceitos Automaticamente
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-zinc-300 font-mono text-xs sm:text-sm">
          <li><code>facebook.com/reel/123456789</code> (Reels canônico)</li>
          <li><code>facebook.com/share/r/xxxxx</code> (Link de compartilhamento de Reel no celular)</li>
          <li><code>facebook.com/share/v/xxxxx</code> (Link de compartilhamento de vídeo no celular)</li>
          <li><code>facebook.com/watch/?v=123456789</code> (Facebook Watch desktop/mobile)</li>
          <li><code>fb.watch/xxxxx</code> (Encurtador oficial do Facebook)</li>
        </ul>
        <p>
          Basta colar qualquer um desses cinco formatos diretamente no nosso{" "}
          <Link href="/facebook" className="text-lime underline hover:text-[#bbf758]">
            baixador de Reels do Facebook
          </Link>{" "}
          ou conferir todos os detalhes no{" "}
          <Link
            href="/blog/como-baixar-reels-do-instagram-e-facebook"
            className="text-lime underline hover:text-[#bbf758]"
          >
            guia completo de download em 1080p
          </Link>
          .
        </p>
      </section>

      <section id="faq-fb-links" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Perguntas Frequentes (FAQ)
        </h2>
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {faqItems.map((item) => (
            <div key={item.question} className="py-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">{item.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// =========================================================================
// EN 3: HOW TO DOWNLOAD FACEBOOK REELS (/share/r/, WATCH & fb.watch)
// =========================================================================
export function EnFacebookShareLinksPost() {
  const faqItems = [
    {
      question: "Why do facebook.com/share/r/ links fail on older downloaders?",
      answer:
        "The Facebook mobile app generates obfuscated /share/r/ and /share/v/ redirect links instead of direct numeric video IDs. BaixarReels accepts /share/r/, /share/v/, fb.watch, and /watch/?v= links natively.",
    },
    {
      question: "Should I download Facebook Reels in HD or SD?",
      answer:
        "Choose HD (720p/1080p) for crisp playback and editing, or SD (360p/480p) when you want a lightweight MP4 file for quick messaging or limited storage.",
    },
    {
      question: "Can I download videos from private Facebook groups or friends-only posts?",
      answer:
        "No. Only public Facebook Reels, public Page videos, and public Watch clips are supported. Private group and friends-only media cannot be accessed.",
    },
  ];

  return (
    <div className="mt-8 space-y-12 text-zinc-300 leading-relaxed text-sm sm:text-base">
      <FAQStructuredData items={faqItems} inLanguage="en" />

      <section id="fb-links-answer" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          How to Download Facebook Reels From /share/r/, Watch &amp; fb.watch Links
        </h2>
        <div className="aeo-answer p-5 rounded-2xl bg-[#0c0c0c] border-l-4 border-l-lime border border-[#1f1f1f] text-zinc-200">
          <p className="font-medium leading-relaxed">
            To download any public Facebook Reel or video—including mobile /share/r/ links, short fb.watch URLs, and /watch/?v= pages—tap Share, select Copy Link, paste it into the BaixarReels Facebook Downloader, and select the HD or SD MP4 stream.
          </p>
        </div>
        <p>
          Depending on whether you use iOS, Android, or desktop Chrome, Facebook copies a different URL format. Many legacy web utilities strip query parameters like <code>?v=</code> or break on mobile <code>/share/r/</code> links.
        </p>
      </section>

      <section id="supported-fb-formats" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          All 5 Supported Facebook URL Patterns
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-zinc-300 font-mono text-xs sm:text-sm">
          <li><code>facebook.com/reel/123456789</code> (Canonical Reels URL)</li>
          <li><code>facebook.com/share/r/xxxxx</code> (Mobile App Reel Share link)</li>
          <li><code>facebook.com/share/v/xxxxx</code> (Mobile App Video Share link)</li>
          <li><code>facebook.com/watch/?v=123456789</code> (Facebook Watch video URL)</li>
          <li><code>fb.watch/xxxxx</code> (Official Facebook short redirect)</li>
        </ul>
        <p>
          Paste any of these URLs into our{" "}
          <Link href="/en/facebook" className="text-lime underline hover:text-[#bbf758]">
            Facebook Reel Downloader
          </Link>{" "}
          or read our{" "}
          <Link
            href="/en/blog/download-reels-instagram-guide"
            className="text-lime underline hover:text-[#bbf758]"
          >
            complete 1080p Reels downloading guide
          </Link>
          .
        </p>
      </section>

      <section id="faq-fb-en" className="space-y-4 scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {faqItems.map((item) => (
            <div key={item.question} className="py-4 space-y-1.5">
              <h3 className="text-sm font-semibold text-white">{item.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
