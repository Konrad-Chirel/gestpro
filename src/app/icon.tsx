import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          background: '#EA580C',
          color: '#FFFFFF',
          fontSize: '15px',
          fontWeight: 800,
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        GP
      </div>
    ),
    { ...size }
  );
}
