import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const config = { runtime: 'edge' };

export default function handler(_req: NextRequest) {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          background: '#0d1117',
          padding: '40px 56px',
          fontFamily: '"Courier New", monospace',
          border: '1px solid #21262d',
        }}
      >
        {/* Terminal dots */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 36 }}>
          <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#ff5f57' }} />
          <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#febc2e' }} />
          <div style={{ width: 13, height: 13, borderRadius: '50%', background: '#28c840' }} />
          <span style={{ color: '#484f58', fontSize: 13, marginLeft: 10, alignSelf: 'center' }}>
            ~/amadeo-bonde
          </span>
        </div>

        {/* Prompt line */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ color: '#3fb950', fontSize: 18 }}>❯</span>
          <span style={{ color: '#8b949e', fontSize: 18, marginLeft: 10 }}>whoami</span>
        </div>

        {/* Name */}
        <div style={{ display: 'flex', marginBottom: 14 }}>
          <span style={{ color: '#f0f6fc', fontSize: 54, fontWeight: 'bold', letterSpacing: '-1px' }}>
            amadeo bonde
          </span>
        </div>

        {/* Tagline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 'auto' }}>
          <span style={{ color: '#8b949e', fontSize: 21 }}>
            hardware × software · NVMe inference · iOS + AI · automation
          </span>
          <span style={{ color: '#8b949e', fontSize: 21 }}>
            accelerating development cycles using <span style={{ color: '#58a6ff' }}>Cursor</span>, <span style={{ color: '#58a6ff' }}>Claude 3.5 Sonnet</span>, and <span style={{ color: '#58a6ff' }}>Copilot</span>
          </span>
        </div>

        {/* Divider */}
        <div style={{ display: 'flex', width: '100%', height: 1, background: '#21262d', marginBottom: 32 }} />

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 64 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ color: '#58a6ff', fontSize: 34, fontWeight: 'bold' }}>1,358</span>
            <span style={{ color: '#8b949e', fontSize: 13 }}>cycles · beat Claude Opus 4.5</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ color: '#58a6ff', fontSize: 34, fontWeight: 'bold' }}>~60%</span>
            <span style={{ color: '#8b949e', fontSize: 13 }}>NVMe I/O reduction · sparse FFN</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ color: '#58a6ff', fontSize: 34, fontWeight: 'bold' }}>5</span>
            <span style={{ color: '#8b949e', fontSize: 13 }}>production projects shipped</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ color: '#58a6ff', fontSize: 34, fontWeight: 'bold' }}>Bergen Co, NJ</span>
            <span style={{ color: '#8b949e', fontSize: 13 }}>abonde421@gmail.com</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 400 }
  );
}
