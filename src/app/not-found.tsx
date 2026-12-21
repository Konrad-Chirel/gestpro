'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="gestpro-grid-bg min-h-screen bg-background text-on-surface flex flex-col items-center justify-center p-5 sm:p-8 text-center">
      <div className="max-w-lg w-full rounded-3xl border border-border-base bg-surface/90 backdrop-blur-md p-7 sm:p-10 shadow-2xl flex flex-col items-center gap-6 animate-hero-enter">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary font-mono text-xs font-semibold">
          <span>ERREUR 404</span>
          <span>·</span>
          <span>ROUTE INTROUVABLE</span>
        </div>

        <div className="w-16 h-16 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary shadow-lg shadow-primary/10">
          <span className="material-symbols-outlined text-[34px]">travel_explore</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
            Cette page n&apos;existe pas dans GestPro.
          </h1>
          <p className="text-text-secondary text-sm leading-relaxed">
            L&apos;adresse demandée a peut-être été déplacée ou supprimée. Reprenez directement
            votre navigation ci-dessous.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <Link
            href="/dashboard"
            className="h-11 px-5 bg-primary hover:bg-primary-hover text-on-primary rounded-xl font-semibold text-sm transition-all shadow-md shadow-primary/20 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">dashboard</span>
            <span>Tableau de bord</span>
          </Link>
          <Link
            href="/"
            className="h-11 px-5 bg-surface-container-low hover:bg-surface-container border border-border-base text-text-primary rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span>Accueil</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[15px]">arrow_back</span>
          <span>Revenir à la page précédente</span>
        </button>
      </div>
    </div>
  );
}
