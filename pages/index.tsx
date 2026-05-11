export default function Home() {
  const base = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000';

  const projects = [
    {
      name: 'podcastbrief',
      desc: 'Automated knowledge-extraction pipeline. Transcribes audio via Whisper, uses local LLMs (Gemma 4) to convert unstructured audio into a queryable Obsidian-style notes database. React/TypeScript frontend — full-stack agentic workflow.',
      stack: 'React,TypeScript,Python',
      metric: 'LLM Agent',
      metricLabel: 'end-to-end pipeline',
    },
    {
      name: 'HerbLens',
      desc: 'iOS app integrating Gemini Vision for real-time herb identification. Supabase (PostgreSQL) powers relational data management, scalable health scoring, and user tracking via Deno edge functions.',
      stack: 'Swift,TypeScript',
      metric: 'PostgreSQL',
      metricLabel: 'relational DB backend',
    },
    {
      name: 'viralreels',
      desc: 'End-to-end automated marketing content pipeline. Orchestrates Claude, Gemini, and ElevenLabs APIs to script, generate, and assemble short-form video — demonstrating LLM orchestration to specific business outcomes.',
      stack: 'Python,TypeScript',
      metric: '3 LLMs',
      metricLabel: 'orchestrated per run',
    },
    {
      name: 'anthropic-kernel-challenge',
      desc: "Optimized Anthropic's VLIW SIMD scheduler to 1,358 cycles (rank 148/391). DAG-based instruction scheduling, WAR hazard elimination, SIMD batching — strong CS fundamentals and algorithmic optimization.",
      stack: 'C++,CUDA',
      metric: '148 / 391',
      metricLabel: 'global rank',
    },
    {
      name: 'jetson-inference',
      desc: 'LLM inference engine for Jetson Orin Nano. Streams quantized model weights off NVMe via io_uring zero-copy I/O — no full-model RAM load. Sparse FFN with activation prediction cuts I/O by ~60%.',
      stack: 'C++,CUDA,Python',
      metric: '~60%',
      metricLabel: 'I/O reduction',
    },
  ];

  return (
    <div style={{ fontFamily: 'monospace', background: '#0d1117', color: '#c9d1d9', minHeight: '100vh', padding: 40 }}>
      <h1 style={{ color: '#58a6ff' }}>amadeo bonde · profile cards</h1>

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
