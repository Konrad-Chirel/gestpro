'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fr" className="dark">
      <body className="min-h-screen bg-[#0E1217] text-[#E3E8EF] font-sans flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-[#232A34] bg-[#151A21] p-8 text-center space-y-5 shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FB923C]/15 border border-[#FB923C]/30 flex items-center justify-center font-bold text-[#FB923C] text-xl">
            GP
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-[#F2F5F9]">Erreur critique de l&apos;application</h1>
            <p className="text-sm text-[#8D98A8] leading-relaxed">
              Une erreur inattendue a empêché le rendu de GestPro. Vous pouvez relancer
              l&apos;interface en un clic.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="px-5 py-2.5 rounded-xl bg-[#FB923C] hover:bg-[#FDA762] text-[#1A0B02] font-semibold text-sm transition-colors cursor-pointer"
            >
              Recharger GestPro
            </button>
            <a
              href="/"
              className="px-5 py-2.5 rounded-xl border border-[#232A34] bg-[#1B212A] hover:bg-[#222933] text-[#E3E8EF] font-semibold text-sm transition-colors"
            >
              Retour à l&apos;accueil
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
