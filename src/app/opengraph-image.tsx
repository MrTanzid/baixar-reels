import { ImageResponse } from "next/og";

export const alt = "BaixarReels - Baixar Reels do Instagram e Facebook";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#09090b",
          color: "#fafafa",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Subtle grid pattern border */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px solid #27272a",
            borderRadius: "16px",
            pointerEvents: "none",
          }}
        />

        {/* Top bar: Brand Mark */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "#18181b",
              border: "1px solid #3f3f46",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Play Aperture */}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fafafa"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="9" stroke="#52525b" />
              <polygon points="10,8 16,12 10,16" fill="#3b82f6" stroke="none" />
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
            <span style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.03em" }}>
              Baixar
            </span>
            <span style={{ fontSize: "28px", fontWeight: "400", color: "#a1a1aa" }}>
              Reels
            </span>
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#3b82f6",
                marginLeft: "4px",
              }}
            />
          </div>
        </div>

        {/* Center: Hero copy */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              borderRadius: "9999px",
              backgroundColor: "#18181b",
              border: "1px solid #27272a",
              color: "#a1a1aa",
              fontSize: "15px",
              fontWeight: "500",
              alignSelf: "flex-start",
            }}
          >
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#3b82f6" }} />
            <span>Processamento direto · 100% online · Sem cadastro</span>
          </div>

          <div
            style={{
              fontSize: "56px",
              fontWeight: "900",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              maxWidth: "960px",
            }}
          >
            Baixar Reels do Instagram e Facebook em MP4 original.
          </div>

          <div
            style={{
              fontSize: "22px",
              color: "#a1a1aa",
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            Preservação de alta resolução e áudio sincronizado. Sem anúncios invasivos.
          </div>
        </div>

        {/* Footer: Domain tag */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "16px",
            color: "#71717a",
            fontFamily: "monospace",
          }}
        >
          <span>https://www.baixarreels.bond</span>
          <span>Instagram · Facebook</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
