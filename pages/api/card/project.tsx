import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const config = { runtime: 'edge' };

const LANG_COLORS: Record<string, string> = {
  python: '#3572A5',
  swift: '#F05138',
  cpp: '#f34b7d',
  cuda: '#76B900',
  typescript: '#3178C6',
  go: '#00ADD8',
};

export default function handler(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const name = searchParams.get('name') ?? 'project';
  const desc = searchParams.get('desc') ?? '';
  const stack = (searchParams.get('stack') ?? '').split(',').filter(Boolean);
  const metric = searchParams.get('metric') ?? '';
  const metricLabel = searchParams.get('metricLabel') ?? '';

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: '#161b22',
          padding: '32px 40px',
          fontFamily: '"Courier New", monospace',
          border: '1px solid #30363d',
          borderRadius: 8,
        }}
      >
        {/* Repo name */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16, gap: 10 }}>
          <svg width="20" height="20" viewBox="0 0 16 16" fill="#8b949e">
            <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z"/>
          </svg>
          <span style={{ color: '#58a6ff', fontSize: 24, fontWeight: 'bold' }}>{name}</span>
        </div>

        {/* Description */}
        <div style={{ display: 'flex', marginBottom: 'auto' }}>
          <span style={{ color: '#8b949e', fontSize: 16, lineHeight: 1.5 }}>{desc}</span>
        </div>

        {/* Bottom row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Stack badges */}
          <div style={{ display: 'flex', gap: 8 }}>
            {stack.map((lang) => (
              <div
                key={lang}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '3px 10px',
                  background: '#21262d',
                  borderRadius: 20,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: LANG_COLORS[lang.toLowerCase()] ?? '#8b949e',
                  }}
                />
                <span style={{ color: '#c9d1d9', fontSize: 13 }}>{lang}</span>
              </div>
            ))}
          </div>

          {/* Metric callout */}
          {metric && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ color: '#3fb950', fontSize: 26, fontWeight: 'bold' }}>{metric}</span>
              <span style={{ color: '#484f58', fontSize: 12 }}>{metricLabel}</span>
            </div>
          )}
        </div>
      </div>
    ),
    { width: 600, height: 200 }
  );
}
