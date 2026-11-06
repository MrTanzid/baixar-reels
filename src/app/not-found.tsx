import Link from "next/link";
import { ArrowLeft, Home, Video } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16 bg-black">
      <div className="max-w-sm w-full bg-[#0c0c0c] rounded-2xl border border-[#1f1f1f] p-7 text-center shadow-xl space-y-4">
        <div className="w-12 h-12 rounded-xl bg-[#141414] border border-[#27272a] text-[#a7f432] flex items-center justify-center mx-auto text-sm font-mono font-bold shadow-xs">
          404
        </div>

        <div className="space-y-1.5">
          <h1 className="text-lg font-bold font-mono text-white">
            Página não encontrada
          </h1>
          <p className="text-xs text-zinc-400 leading-relaxed">
            O endereço informado não existe ou foi modificado.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 text-xs font-mono">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#a7f432] text-black font-bold hover:bg-[#bbf758] transition-all shadow-[0_0_15px_rgba(167,244,50,0.2)]"
          >
            <Home className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Início</span>
          </Link>
          <Link
            href="/instagram"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#27272a] bg-[#141414] text-zinc-300 font-medium hover:text-[#a7f432] hover:border-[#a7f432]/40 transition-all"
          >
            <Video className="w-3.5 h-3.5 text-zinc-400" />
            <span>Instagram</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
