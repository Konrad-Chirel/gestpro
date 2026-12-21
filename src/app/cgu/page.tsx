import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation",
  description:
    "Conditions Générales d'Utilisation (CGU) du progiciel de facturation et gestion commerciale GestPro.",
};

export default function CguPage() {
  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col">
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border-base">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-xl bg-primary text-on-primary flex items-center justify-center font-bold text-xs">
              GP
            </span>
            <span className="font-bold text-base text-text-primary">GestPro</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            <span>Retour à l&apos;accueil</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="rounded-2xl border border-border-base bg-surface p-6 sm:p-10 space-y-8">
          <div className="space-y-2 pb-6 border-b border-border-base">
            <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
              Mentions &amp; Cadre d&apos;usage
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              Conditions Générales d&apos;Utilisation
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              Dernière mise à jour : décembre 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">1. Objet du service</h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              GestPro est une application web SaaS de gestion commerciale et de facturation
              permettant la gestion du catalogue produits, des clients, des bons de commande, des
              factures PDF, des encaissements et de l&apos;envoi d&apos;e-mails transactionnels.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">2. Accès et sécurité du compte</h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              L&apos;utilisateur est responsable de la confidentialité de ses identifiants de
              connexion ainsi que de l&apos;exactitude des informations légales (NINEA, SIRET, TVA,
              adresse) renseignées sur ses documents commerciaux.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">3. Propriété &amp; disponibilité</h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              L&apos;ensemble des documents, clients et écritures saisis restent la propriété
              exclusive de l&apos;utilisateur. L&apos;éditeur met en œuvre les mesures techniques
              nécessaires pour assurer la disponibilité et la sécurité de la plateforme.
            </p>
          </section>

          <div className="pt-6 border-t border-border-base flex flex-wrap items-center justify-between gap-4 text-xs text-text-secondary">
            <span>GestPro S.A.S · Progiciel ERP &amp; Facturation</span>
            <Link href="/confidentialite" className="text-primary font-semibold hover:underline">
              Politique de confidentialité →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
