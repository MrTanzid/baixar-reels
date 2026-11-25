import type { Metadata, Viewport } from "next";
import { RootShell, buildRootMetadata, sharedViewport } from "@/components/root-shell";

export const viewport: Viewport = sharedViewport;
export const metadata: Metadata = buildRootMetadata("en");

export default function EnglishRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootShell lang="en">{children}</RootShell>;
}
