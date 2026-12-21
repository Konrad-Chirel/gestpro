'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';

const QUICK_ROUTES = [
  { href: '/dashboard', icon: 'dashboard', label: 'Tableau de bord', path: '/dashboard' },
  { href: '/dashboard/factures', icon: 'receipt_long', label: 'Factures', path: '/factures' },
  { href: '/dashboard/commandes', icon: 'shopping_cart', label: 'Commandes', path: '/commandes' },
  { href: '/dashboard/clients', icon: 'group', label: 'Clients', path: '/clients' },
];

export default function NotFound() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme, user } = useStore();

  const safePath = pathname && pathname.length > 0 ? pathname : '/introuvable';

  return (
    <div className="gestpro-grid-bg min-h-screen bg-background text-on-surface flex flex-col">
      {/* Minimal Top Bar */}
      <header className="w-full border-b border-border-base bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-primary text-on-primary flex items-center justify-center font-bold text-xs shadow-xs shadow-primary/30">
              GP
            </span>
            <span className="font-bold text-base tracking-tight text-text-primary">GestPro</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
              aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
              className="w-9 h-9 rounded-lg border border-border-base bg-surface hover:bg-surface-container flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <Link
              href={user ? '/dashboard' : '/login'}
              className="h-9 px-3.5 sm:px-4 rounded-lg bg-primary hover:bg-primary-hover text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>{user ? 'Mon espace' : 'Connexion'}</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Editorial Split 404 */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Monumental Typography + Requested Path + Primary Actions */}
          <div className="lg:col-span-6 flex flex-col gap-5 animate-hero-enter">
            <div className="flex items-baseline gap-3">
              <span
                aria-hidden="true"
                className="text-[76px] sm:text-[108px] font-bold tracking-[-0.055em] leading-none text-text-primary select-none tabular-nums"
              >
                4<span className="text-primary">0</span>4
              </span>
              <span className="px-2.5 py-1 rounded-md border border-error/30 bg-error-container/70 text-on-error-container font-mono text-[11px] font-bold uppercase tracking-wider">
                Document introuvable
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-text-primary leading-[1.15]">
              Cette page ne figure dans aucun registre GestPro.
            </h1>

            <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-lg">
              L&apos;adresse saisie est peut-être erronée, archivée ou déplacée. Aucune donnée
              n&apos;a été perdue — choisissez une destination pour reprendre votre travail.
            </p>

            {/* Live Requested URL Bar */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-border-base bg-surface/90 backdrop-blur-sm font-mono text-xs text-text-secondary max-w-full overflow-hidden">
              <span className="w-2 h-2 rounded-full bg-error shrink-0" />
              <span className="truncate text-text-primary">{safePath}</span>
              <span className="ml-auto px-1.5 py-0.5 rounded bg-surface-container text-[10px] font-semibold text-text-secondary shrink-0">
                HTTP 404
              </span>
            </div>

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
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

          {/* Right Column: Signature GestPro "Error Invoice ERR-404" Card */}
          <div className="lg:col-span-6 animate-hero-enter-delay-1">
            <div className="relative rounded-2xl border border-border-base bg-surface shadow-2xl overflow-hidden transition-transform duration-300 lg:hover:-translate-y-1">
              {/* Top Window Bar */}
              <div className="px-5 py-3.5 border-b border-border-base bg-surface-container-low flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-text-secondary">
                    ERR-2026-404.pdf
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-md border border-primary/30 bg-primary/10 text-primary font-mono text-[10.5px] font-bold uppercase tracking-wider">
                  Non répertoriée
                </span>
              </div>

              {/* Invoice Body */}
              <div className="p-5 sm:p-7 space-y-5">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-border-base">
                  <div>
                    <div className="font-mono text-[11px] font-semibold text-primary uppercase">
                      Avis de navigation
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-text-primary tracking-tight mt-0.5">
                      FACTURE N° ERR-404
                    </div>
                  </div>
                  <div className="text-right text-xs text-text-secondary">
                    <div className="font-semibold text-text-primary">Statut : Introuvable</div>
                    <div className="font-mono text-[11px] mt-0.5">Solde dû : 0 FCFA</div>
                  </div>
                </div>

                {/* Witty ERP Line Items */}
                <div className="divide-y divide-border-base text-xs">
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-text-primary">
                        Recherche de la route demandée
                      </div>
                      <div className="text-[11px] text-text-secondary font-mono truncate max-w-[230px] sm:max-w-[300px]">
                        {safePath}
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-error shrink-0">0 résultat</span>
                  </div>

                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-text-primary">
                        Redirection vers un module valide
                      </div>
                      <div className="text-[11px] text-text-secondary">
                        Accès immédiat aux raccourcis ci-dessous
                      </div>
                    </div>
                    <span className="font-mono font-semibold text-emerald-500 shrink-0">
                      Offerte
                    </span>
                  </div>
                </div>

                {/* Quick Direct Destinations */}
                <div className="pt-2 space-y-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                    Accès rapides GestPro
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {QUICK_ROUTES.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group p-3 rounded-xl border border-border-base bg-surface-container-low hover:bg-surface-container hover:border-primary/40 transition-all flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="material-symbols-outlined text-[18px] text-primary shrink-0">
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-text-primary truncate">
                              {item.label}
                            </div>
                            <div className="text-[10px] font-mono text-text-secondary truncate">
                              {item.path}
                            </div>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-[15px] text-text-secondary group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0">
                          arrow_forward
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
