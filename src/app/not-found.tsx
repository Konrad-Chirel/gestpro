'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';

export default function NotFound() {
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useStore();

  const safePath = pathname && pathname.length > 0 ? pathname : '/introuvable';

  return (
    <main className="gestpro-grid-bg min-h-screen w-full bg-background text-on-surface flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-2xl flex flex-col items-center text-center gap-6 animate-hero-enter">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="text-[88px] sm:text-[132px] font-bold tracking-[-0.06em] leading-none text-text-primary select-none tabular-nums"
          >
            4<span className="text-primary">0</span>4
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-error/25 bg-error-container/60 text-on-error-container font-sans text-xs font-semibold tracking-normal">
            <span className="w-1.5 h-1.5 rounded-full bg-error shrink-0" />
            <span>Document introuvable</span>
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-text-primary leading-[1.14]">
          Cette page ne figure dans aucun registre GestPro.
        </h1>

        <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-xl">
          L&apos;adresse saisie est peut-être erronée, archivée ou déplacée. Aucune donnée
          n&apos;a été perdue — choisissez une destination pour reprendre votre travail.
        </p>

        {/* Live Requested URL Bar */}
        <div className="w-full max-w-md inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border-base bg-surface/90 backdrop-blur-sm font-mono text-xs text-text-secondary shadow-xs overflow-hidden">
          <span className="w-2 h-2 rounded-full bg-error shrink-0" />
          <span className="truncate text-text-primary">{safePath}</span>
          <span className="ml-auto px-2 py-0.5 rounded bg-surface-container text-[10.5px] font-semibold text-text-secondary shrink-0">
            HTTP 404
          </span>
        </div>

        {/* Action Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2 w-full sm:w-auto">
          <Link
            href={user ? '/dashboard' : '/'}
            className="h-11 px-6 rounded-xl bg-primary hover:bg-primary-hover text-on-primary font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]">
              {user ? 'dashboard' : 'home'}
            </span>
            <span>{user ? 'Retour au tableau de bord' : "Retour à l'accueil"}</span>
          </Link>

          <button
            type="button"
            onClick={() => router.back()}
            className="h-11 px-5 rounded-xl border border-border-base bg-surface hover:bg-surface-container text-text-primary font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Page précédente</span>
          </button>
        </div>
      </div>
    </main>
  );
}
