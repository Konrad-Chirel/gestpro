'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/react';

type ConsentState = 'accepted' | 'refused' | null;

const STORAGE_KEY = 'gestpro_cookie_consent_v1';
const OPEN_EVENT = 'gestpro:open-cookie-settings';

export function openCookieSettings() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>(null);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'accepted' || saved === 'refused') {
        setConsent(saved);
        setBannerOpen(false);
      } else {
        setBannerOpen(true);
      }
    } catch {
      setBannerOpen(true);
    }

    const onOpen = () => setBannerOpen(true);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const saveConsent = (choice: 'accepted' | 'refused') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // ignore storage restrictions
    }
    setConsent(choice);
    setBannerOpen(false);
  };

  return (
    <>
      {consent === 'accepted' && <Analytics />}

      {bannerOpen && (
        <aside
          role="dialog"
          aria-label="Gestion des cookies"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-[440px] z-[80] rounded-2xl border border-border-base bg-surface/95 backdrop-blur-md p-4 sm:p-5 shadow-2xl no-print"
        >
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">cookie</span>
            </span>
            <div className="flex flex-col gap-1.5 min-w-0">
              <h2 className="text-sm font-bold text-text-primary">
                Vos préférences de confidentialité
              </h2>
              <p className="text-xs leading-relaxed text-text-secondary">
                GestPro utilise des cookies strictement nécessaires à votre session et, avec votre
                accord, des statistiques anonymes de performance.{' '}
                <Link
                  href="/confidentialite"
                  className="text-primary font-semibold hover:underline"
                >
                  En savoir plus
                </Link>
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => saveConsent('refused')}
              className="h-9 px-3.5 rounded-lg border border-border-base bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-text-primary transition-colors cursor-pointer"
            >
              Refuser les statistiques
            </button>
            <button
              type="button"
              onClick={() => saveConsent('accepted')}
              className="h-9 px-4 rounded-lg bg-primary hover:bg-primary-hover text-on-primary text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Tout accepter
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
