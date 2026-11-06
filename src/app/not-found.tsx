import Link from "next/link";
import { ArrowLeft, Home, Search, Video } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-slate-50">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center shadow-xs space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
          <Search className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
            Erro 404
          </span>
          <h1 className="text-2xl font-bold text-slate-900">
            Página Não Encontrada
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            O endereço acessado não existe, foi alterado ou está temporariamente indisponível.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors shadow-2xs"
          >
            <Home className="w-4 h-4" />
            <span>Página Inicial</span>
          </Link>
          <Link
            href="/instagram"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors"
          >
            <Video className="w-4 h-4 text-pink-600" />
            <span>Instagram Reels</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

