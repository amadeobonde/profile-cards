export default function Home() {
  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000';

  const projects = [
    {
      name: 'jetson-inference',
      desc: 'LLM inference engine for Jetson Orin Nano. Streams quantized weights off NVMe via io_uring, custom CUDA kernels, sparse FFN cuts I/O ~60%.',
      stack: 'CUDA,C++,Python',
      metric: '~60%',
      metricLabel: 'I/O reduction',
    },
    {
      name: 'anthropic-kernel-challenge',
      desc: "Optimized Anthropic's VLIW SIMD scheduler — 1,358 cycles, beating Claude Opus 4.5 (1,363). DAG scheduling, WAR hazard elimination, SIMD batching.",
      stack: 'C++,CUDA',
      metric: '1,358',
      metricLabel: 'cycles (beat Claude Opus)',
    },
    {
      name: 'HerbLens',
      desc: 'iOS plant ID app — camera → instant ID → AI chat. SwiftUI, Supabase, Deno edge functions, Gemini vision + Claude.',
      stack: 'Swift,TypeScript',
      metric: '',
      metricLabel: '',
    },
    {
      name: 'devexana-reels',
      desc: 'Automated Instagram Reels pipeline — 6 video formats, Gemini AI captions, quality gate, Telegram review bot.',
      stack: 'Python,TypeScript',
      metric: '12k+',
      metricLabel: 'lines of code',
    },
    {
      name: 'podcastbrief',
      desc: 'Spotify podcast playlist → morning-brief PDFs + Obsidian vault. Local Gemma 4 via Ollama — zero cloud API cost.',
      stack: 'Python',
      metric: '',
      metricLabel: '',
    },
  ];

  return (
    <div style={{ fontFamily: 'monospace', background: '#0d1117', color: '#c9d1d9', minHeight: '100vh', padding: 40 }}>
      <h1 style={{ color: '#58a6ff' }}>profile-cards preview</h1>

      <h2>hero</h2>
      <img src={`${base}/api/card/hero`} style={{ width: '100%', border: '1px solid #21262d' }} />

      <h2 style={{ marginTop: 40 }}>projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {projects.map((p) => {
          const url = `${base}/api/card/project?name=${encodeURIComponent(p.name)}&desc=${encodeURIComponent(p.desc)}&stack=${encodeURIComponent(p.stack)}&metric=${encodeURIComponent(p.metric)}&metricLabel=${encodeURIComponent(p.metricLabel)}`;
          return <img key={p.name} src={url} style={{ width: '100%', border: '1px solid #30363d' }} />;
        })}
      </div>
    </div>
  );
}
