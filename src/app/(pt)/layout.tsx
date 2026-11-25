import type { Metadata, Viewport } from "next";
import { RootShell, buildRootMetadata, sharedViewport } from "@/components/root-shell";

export const viewport: Viewport = sharedViewport;
export const metadata: Metadata = buildRootMetadata("pt");

export default function PortugueseRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell lang="pt">{children}</RootShell>;
}
