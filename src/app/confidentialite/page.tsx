import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politique de confidentialité',
  description:
    'Politique de confidentialité et protection des données personnelles (RGPD) de la plateforme GestPro.',
};

export default function ConfidentialitePage() {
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
              Conformité RGPD
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary">
              Politique de confidentialité
            </h1>
            <p className="text-xs sm:text-sm text-text-secondary">
              Dernière mise à jour : décembre 2026
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">1. Données collectées</h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              Dans le cadre de l&apos;utilisation de GestPro (gestion commerciale, clients,
              commandes, factures et paiements), nous collectons uniquement les données nécessaires
              au fonctionnement de votre espace : adresse e-mail, nom complet, raison sociale,
              coordonnées de facturation et documents commerciaux créés dans votre compte.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">
              2. Finalité, hébergement &amp; sécurité
            </h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              Vos données sont hébergées sur PostgreSQL Supabase avec isolation stricte par
              utilisateur via <strong>Row Level Security (RLS)</strong>. Les transmissions sont
              chiffrées en TLS/SSL, les mots de passe ne sont jamais stockés en clair, et les
              e-mails de facturation sont acheminés de manière sécurisée via Resend.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">3. Cookies &amp; mesure d&apos;audience</h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              GestPro utilise des cookies techniques indispensables à l&apos;authentification et au
              maintien de votre session. Les statistiques anonymisées de performance (Vercel
              Analytics) ne sont activées qu&apos;après votre consentement explicite via le bandeau
              de confidentialité, modifiable à tout moment depuis le pied de page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-text-primary">4. Vos droits (RGPD)</h2>
            <p className="text-sm leading-relaxed text-text-secondary">
              Conformément au Règlement Général sur la Protection des Données, vous disposez d&apos;un
              droit d&apos;accès, de rectification, de portabilité et de suppression de vos données
              personnelles directement depuis vos paramètres ou en contactant l&apos;éditeur.
            </p>
          </section>

          <div className="pt-6 border-t border-border-base flex flex-wrap items-center justify-between gap-4 text-xs text-text-secondary">
            <span>GestPro S.A.S · Progiciel ERP &amp; Facturation</span>
            <Link href="/cgu" className="text-primary font-semibold hover:underline">
              Consulter les CGU →
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
