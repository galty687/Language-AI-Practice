'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#FDF2F3',
    primaryTextColor: '#1A1A1A',
    primaryBorderColor: '#8C0515',
    lineColor: '#8C0515',
    secondaryColor: '#F5EDD8',
    tertiaryColor: '#E8F4FD',
    fontFamily: 'system-ui, sans-serif',
    fontSize: '14px',
    nodeBorder: '#8C0515',
    mainBkg: '#FDF2F3',
    clusterBkg: '#FEFCFB',
    clusterBorder: '#E8E0DD',
  },
  flowchart: {
    htmlLabels: true,
    curve: 'basis',
    padding: 12,
    nodeSpacing: 40,
    rankSpacing: 50,
  },
});

let counter = 0;

export function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState('');
  const [id] = useState(() => `mermaid-${counter++}`);

  useEffect(() => {
    let cancelled = false;
    mermaid.render(id, chart.trim()).then(({ svg }) => {
      if (!cancelled) setSvg(svg);
    }).catch(console.error);
    return () => { cancelled = true; };
  }, [chart, id]);

  return (
    <div
      ref={ref}
      style={{
        textAlign: 'center',
        margin: '24px 0',
        padding: '20px',
        background: '#FEFCFB',
        border: '1px solid #E8E0DD',
        borderRadius: '10px',
        overflowX: 'auto',
      }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
