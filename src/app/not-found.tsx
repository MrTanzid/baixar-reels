import Link from "next/link";
import { ArrowLeft, Home, Video } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-white">
      <div className="max-w-sm w-full bg-zinc-50 rounded-xl border border-zinc-200 p-6 text-center shadow-2xs space-y-4">
        <div className="w-10 h-10 rounded-lg bg-zinc-200 text-zinc-800 flex items-center justify-center mx-auto text-xs font-mono font-bold">
          404
        </div>

        <div className="space-y-1">
          <h1 className="text-base font-bold text-zinc-950">
            Página não encontrada
          </h1>
          <p className="text-xs text-zinc-500 leading-relaxed">
            O endereço informado não existe ou foi modificado.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2 text-xs">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-950 text-white font-medium hover:bg-zinc-800 transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Início</span>
          </Link>
          <Link
            href="/instagram"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 bg-white text-zinc-700 font-medium hover:bg-zinc-100 transition-colors"
          >
            <Video className="w-3.5 h-3.5 text-zinc-500" />
            <span>Instagram</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
