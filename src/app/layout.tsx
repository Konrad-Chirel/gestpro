import type { Metadata, Viewport } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { CookieConsent } from '@/components/CookieConsent';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gestpro-three.vercel.app';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0E1217' },
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'GestPro – Gestion commerciale et facturation moderne',
    template: '%s · GestPro',
  },
  description:
    'Suivez chaque paiement, gérez vos clients, commandes et factures PDF en FCFA et EUR avec un tableau de bord rapide et sécurisé par PostgreSQL RLS.',
  keywords: [
    'GestPro',
    'facturation',
    'ERP PME',
    'gestion commerciale',
    'factures PDF',
    'FCFA',
    'EUR',
    'Supabase',
    'Next.js',
  ],
  authors: [{ name: 'Konrad Chirel' }],
  creator: 'Konrad Chirel',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: SITE_URL,
    siteName: 'GestPro',
    title: 'GestPro – Gestion commerciale et facturation moderne',
    description:
      'Bons de commande, factures PDF certifiées, encaissements FCFA & EUR et envoi Resend sur PostgreSQL RLS.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GestPro – Gestion commerciale et facturation moderne',
    description:
      'Bons de commande, factures PDF certifiées, encaissements FCFA & EUR et envoi Resend sur PostgreSQL RLS.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark" data-theme="dark" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/material-symbols-outlined.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background font-sans text-on-surface antialiased transition-colors duration-200">
        <StoreProvider>
          {children}
          <CookieConsent />
        </StoreProvider>
      </body>
    </html>
  );
}
