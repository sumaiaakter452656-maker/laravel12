import config from '../config';

let fmt;
export function money(v) {
  if (!fmt) {
    try { fmt = new Intl.NumberFormat(config.currency.locale, { style: 'currency', currency: config.currency.code }); }
    catch { fmt = { format: n => config.currency.symbol + Number(n).toFixed(2) }; }
  }
  return fmt.format(Number(v) || 0);
}
export const num = v => new Intl.NumberFormat('en-US').format(Math.round(Number(v) || 0));
export const compact = v => new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(Number(v) || 0);
export const pct = (a, b) => (b ? Math.round((1 - a / b) * 100) : 0);
export function date(d, opts = { month: 'short', day: 'numeric', year: 'numeric' }) {
  const x = d instanceof Date ? d : new Date(d);
  return isNaN(x) ? '' : x.toLocaleDateString('en-US', opts);
}
export function ago(d) {
  const s = (Date.now() - new Date(d).getTime()) / 1000;
  if (s < 60) return 'just now';
  const units = [[31536000, 'year'], [2592000, 'month'], [604800, 'week'], [86400, 'day'], [3600, 'hour'], [60, 'minute']];
  for (const [n, u] of units) if (s >= n) { const k = Math.floor(s / n); return `${k} ${u}${k > 1 ? 's' : ''} ago`; }
  return '';
}
export const initials = name => (name || '?').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
export const slugify = s => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const cx = (...a) => a.filter(Boolean).join(' ');
const palette = ['#2457ff', '#ff3d68', '#12a150', '#ff8a00', '#7a4dff', '#0f9fbf', '#d63ab0', '#4a5568'];
export const colorFor = s => palette[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length];
