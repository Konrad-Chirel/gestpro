import { ImageResponse } from 'next/og';

export const alt = 'GestPro – Progiciel de gestion commerciale et facturation';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #0E1217 0%, #151A21 55%, #1E140D 100%)',
          color: '#F2F5F9',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: '#FB923C',
              color: '#1A0B02',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 800,
            }}
          >
            GP
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '28px', fontWeight: 800 }}>GestPro</span>
            <span style={{ fontSize: '15px', color: '#9BA6B5' }}>
              ERP Commercial &amp; Facturation
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '940px' }}>
          <div style={{ fontSize: '54px', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
            La gestion commerciale et la facturation, avec la rigueur d’un progiciel moderne.
          </div>
          <div style={{ fontSize: '22px', color: '#9BA6B5', lineHeight: 1.45 }}>
            Commandes, factures PDF certifiées, suivi FCFA &amp; EUR, encaissements et relances Resend sur PostgreSQL RLS.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', fontSize: '16px', fontWeight: 600 }}>
          {['100% RLS Supabase', 'FCFA & EUR', 'PDF & Resend', 'Next.js 16'].map((badge) => (
            <div
              key={badge}
              style={{
                padding: '10px 18px',
                borderRadius: '10px',
                border: '1px solid #2C3440',
                background: '#1B212A',
                color: '#FB923C',
              }}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
