// Dependency-free SVG charts sized to their container.
import { useEffect, useRef, useState } from 'react';
import { compact } from '@/ShopSphere/lib/format';

function useWidth() {
  const ref = useRef(null);
  const [w, setW] = useState(600);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

const niceMax = v => { const p = 10 ** Math.floor(Math.log10(v || 1)); return Math.ceil((v || 1) / p) * p; };

export function AreaChart({ data, height = 260, format = compact, color = 'var(--brand)', compare }) {
  const [ref, w] = useWidth();
  const [hover, setHover] = useState(null);
  const pad = { l: 44, r: 12, t: 16, b: 28 };
  const max = niceMax(Math.max(...data.map(d => d.value), ...(compare || []).map(d => d.value)));
  const iw = w - pad.l - pad.r, ih = height - pad.t - pad.b;
  const x = i => pad.l + (data.length < 2 ? iw / 2 : (i / (data.length - 1)) * iw);
  const y = v => pad.t + ih - (v / max) * ih;
  const line = arr => arr.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join('');
  const area = `${line(data)}L${x(data.length - 1)},${pad.t + ih}L${x(0)},${pad.t + ih}Z`;
  const step = Math.ceil(data.length / Math.max(2, Math.floor(iw / 56)));
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <svg className="chart" width={w} height={height} onMouseLeave={() => setHover(null)}
        onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); const i = Math.round(((e.clientX - r.left - pad.l) / iw) * (data.length - 1)); setHover(Math.max(0, Math.min(data.length - 1, i))); }}>
        <defs><linearGradient id="ssArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2457ff" stopOpacity=".28" /><stop offset="1" stopColor="#2457ff" stopOpacity="0" /></linearGradient></defs>
        {[0, .25, .5, .75, 1].map(t => <g key={t}><line x1={pad.l} x2={w - pad.r} y1={y(max * t)} y2={y(max * t)} stroke="var(--line)" strokeDasharray={t ? '3 4' : ''} /><text x={pad.l - 8} y={y(max * t) + 4} textAnchor="end">{format(max * t)}</text></g>)}
        {data.map((d, i) => i % step === 0 && <text key={i} x={x(i)} y={height - 8} textAnchor="middle">{d.label}</text>)}
        {compare && <path d={line(compare)} fill="none" stroke="var(--ink-3)" strokeWidth="2" strokeDasharray="5 5" />}
        <path d={area} fill="url(#ssArea)" />
        <path d={line(data)} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
        {hover !== null && <g><line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} stroke="var(--ink-3)" strokeDasharray="3 3" /><circle cx={x(hover)} cy={y(data[hover].value)} r="5" fill={color} stroke="var(--card)" strokeWidth="2" /></g>}
      </svg>
      {hover !== null && (
        <div style={{ position: 'absolute', left: Math.min(w - 150, Math.max(0, x(hover) - 70)), top: 0, background: 'var(--ink)', color: 'var(--bg)', padding: '6px 10px', borderRadius: 8, fontSize: 12, pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          <b>{data[hover].label}</b> · {format(data[hover].value)}{compare && <span style={{ opacity: .7 }}> (prev {format(compare[hover].value)})</span>}
        </div>
      )}
    </div>
  );
}

export function BarChart({ data, height = 220, format = compact, color = 'var(--brand)' }) {
  const [ref, w] = useWidth();
  const pad = { l: 40, r: 8, t: 12, b: 28 };
  const max = niceMax(Math.max(...data.map(d => d.value)));
  const iw = w - pad.l - pad.r, ih = height - pad.t - pad.b;
  const bw = iw / data.length;
  return (
    <div ref={ref}>
      <svg className="chart" width={w} height={height}>
        {[0, .5, 1].map(t => <g key={t}><line x1={pad.l} x2={w - pad.r} y1={pad.t + ih - ih * t} y2={pad.t + ih - ih * t} stroke="var(--line)" strokeDasharray={t ? '3 4' : ''} /><text x={pad.l - 6} y={pad.t + ih - ih * t + 4} textAnchor="end">{format(max * t)}</text></g>)}
        {data.map((d, i) => { const h = (d.value / max) * ih; return <g key={i}><rect x={pad.l + i * bw + bw * .18} y={pad.t + ih - h} width={bw * .64} height={h} rx="5" fill={color} opacity={i === data.length - 1 ? 1 : .55}><title>{`${d.label}: ${format(d.value)}`}</title></rect>{(data.length <= 12 || i % 2 === 0) && <text x={pad.l + i * bw + bw / 2} y={height - 8} textAnchor="middle">{d.label}</text>}</g>; })}
      </svg>
    </div>
  );
}

export function Donut({ data, size = 180, center, sub }) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = 70, c = 2 * Math.PI * r;
  let off = 0;
  return (
    <div className="row" style={{ gap: 24, alignItems: 'center' }}>
      <svg width={size} height={size} viewBox="0 0 180 180" style={{ flex: 'none' }}>
        <circle cx="90" cy="90" r={r} fill="none" stroke="var(--bg-sunk)" strokeWidth="22" />
        {data.map((d, i) => { const len = (d.value / total) * c; const el = <circle key={i} cx="90" cy="90" r={r} fill="none" stroke={d.color} strokeWidth="22" strokeDasharray={`${Math.max(0, len - 2)} ${c}`} strokeDashoffset={-off} transform="rotate(-90 90 90)"><title>{`${d.label}: ${Math.round((d.value / total) * 100)}%`}</title></circle>; off += len; return el; })}
        <text x="90" y="88" textAnchor="middle" style={{ fontFamily: 'var(--head)', fontWeight: 800, fontSize: 24, fill: 'var(--ink)' }}>{center}</text>
        <text x="90" y="108" textAnchor="middle" style={{ fontSize: 11, fill: 'var(--ink-3)' }}>{sub}</text>
      </svg>
      <div className="stack" style={{ gap: 8, flex: 1, minWidth: 140 }}>
        {data.map(d => <div key={d.label} className="row between small"><span><i style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: d.color, marginRight: 8 }} />{d.label}</span><b>{Math.round((d.value / total) * 100)}%</b></div>)}
      </div>
    </div>
  );
}
