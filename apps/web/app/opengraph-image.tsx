import { portfolioConfig } from '@portfolio/shared';
import { ImageResponse } from 'next/og';

export const alt = `${portfolioConfig.personal.name} — ${portfolioConfig.personal.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/**
 * Dynamic OpenGraph image.
 *
 * Generated per request so the copy stays in step with portfolio-config, which
 * is the single source of truth for identity. Replaces the previously
 * hard-coded /images/og-image.jpg, which returned 404.
 */
export default async function OpengraphImage() {
  const { personal } = portfolioConfig;

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#09090b',
        padding: '72px',
        color: '#fafafa',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 12, height: 12, background: '#f6821f' }} />
        <div style={{ fontSize: 24, letterSpacing: 6, color: '#a1a1aa' }}>PORTFOLIO</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
          {personal.name}
        </div>
        <div style={{ fontSize: 40, color: '#f6821f' }}>{personal.tagline}</div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          fontSize: 26,
          color: '#a1a1aa',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div>Distributed systems</div>
          <div>APIs &amp; cloud infrastructure</div>
        </div>
        <div style={{ color: '#fafafa' }}>ayushjaipuriyar.com</div>
      </div>
    </div>,
    size
  );
}
