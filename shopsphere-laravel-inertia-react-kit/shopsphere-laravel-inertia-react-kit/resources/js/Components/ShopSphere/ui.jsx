// Small shared UI primitives.
import { Link } from '@inertiajs/react';
import { useEffect, useState, useId } from 'react';
import Icon from './Icon';
import { money, pct, cx, initials, colorFor } from '@/ShopSphere/lib/format';
import { STATUS_TONE } from '@/ShopSphere/data/ops';

export function Stars({ value = 0, count, size }) {
  return (
    <span className="row" style={{ gap: 6 }}>
      <span className="stars" aria-label={`${value} out of 5 stars`} style={size ? { '--s': size } : undefined}>
        {[1, 2, 3, 4, 5].map(i => <Icon key={i} name="star" className={value >= i - 0.25 ? '' : 'off'} filled />)}
      </span>
      {count !== undefined && <span className="muted small">({count.toLocaleString()})</span>}
    </span>
  );
}

export function Price({ price, compareAt, big }) {
  return (
    <span className={big ? 'pd-price' : 'price'}>
      <b>{money(price)}</b>
      {compareAt > price && <><span className="strike">{money(compareAt)}</span><span className="badge sale">-{pct(price, compareAt)}%</span></>}
    </span>
  );
}

export function Status({ value }) {
  if (!value) return null;
  return <span className={cx('badge', STATUS_TONE[value])}>{String(value).replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase())}</span>;
}

export function Qty({ value, onChange, min = 1, max = 99, small }) {
  return (
    <div className={cx('qty', small && 'sm')}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Decrease quantity"><Icon name="minus" size="sm" /></button>
      <input type="number" value={value} min={min} max={max} aria-label="Quantity" onChange={e => { const n = parseInt(e.target.value, 10); if (!isNaN(n)) onChange(Math.max(min, Math.min(max, n))); }} />
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Increase quantity"><Icon name="plus" size="sm" /></button>
    </div>
  );
}

function useEsc(onClose, open = true) {
  useEffect(() => {
    if (!open) return;
    const h = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', h);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = prev; };
  }, [onClose, open]);
}

export function Modal({ open, onClose, children, size, label }) {
  useEsc(onClose, open);
  if (!open) return null;
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className={cx('modal', size)} role="dialog" aria-modal="true" aria-label={label}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close"><Icon name="x" /></button>
        {children}
      </div>
    </>
  );
}

export function Drawer({ open, onClose, title, children, footer, side }) {
  useEsc(onClose, open);
  if (!open) return null;
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <aside className={cx('drawer', side)} role="dialog" aria-modal="true" aria-label={title}>
        <div className="drawer-h"><h3>{title}</h3><button className="icon-btn" onClick={onClose} aria-label="Close"><Icon name="x" /></button></div>
        <div className="drawer-b">{children}</div>
        {footer && <div className="drawer-f">{footer}</div>}
      </aside>
    </>
  );
}

export function Confirm({ open, title, body, confirmLabel = 'Confirm', danger, onConfirm, onClose }) {
  return (
    <Modal open={open} onClose={onClose} size="sm" label={title}>
      <div style={{ padding: 28 }}>
        <h3>{title}</h3>
        <p className="muted">{body}</p>
        <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20 }}>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className={cx('btn', danger && 'danger')} onClick={() => { onConfirm(); onClose(); }}>{confirmLabel}</button>
        </div>
      </div>
    </Modal>
  );
}

export function Empty({ icon = 'box', title, text, action }) {
  return (
    <div className="empty">
      <div className="ic"><Icon name={icon} /></div>
      <h3>{title}</h3>
      {text && <p className="muted" style={{ maxWidth: 420 }}>{text}</p>}
      {action}
    </div>
  );
}

export function Pagination({ current, last, onPage }) {
  if (last <= 1) return null;
  const pages = [];
  for (let i = 1; i <= last; i++) if (i === 1 || i === last || Math.abs(i - current) <= 1) pages.push(i); else if (pages[pages.length - 1] !== '…') pages.push('…');
  return (
    <nav className="pager" aria-label="Pagination">
      <button onClick={() => onPage(current - 1)} disabled={current <= 1} aria-label="Previous page"><Icon name="chevronLeft" size="sm" /></button>
      {pages.map((p, i) => p === '…' ? <button key={'e' + i} disabled>…</button> : <button key={p} className={p === current ? 'on' : ''} onClick={() => onPage(p)} aria-current={p === current ? 'page' : undefined}>{p}</button>)}
      <button onClick={() => onPage(current + 1)} disabled={current >= last} aria-label="Next page"><Icon name="chevronRight" size="sm" /></button>
    </nav>
  );
}

export function Countdown({ to, small }) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const ms = Math.max(0, new Date(to).getTime() - now);
  const parts = [[Math.floor(ms / 86400000), 'days'], [Math.floor(ms / 3600000) % 24, 'hrs'], [Math.floor(ms / 60000) % 60, 'min'], [Math.floor(ms / 1000) % 60, 'sec']];
  return <div className={cx('countdown', small && 'sm')} role="timer">{parts.map(([v, l]) => <div key={l}><b>{String(v).padStart(2, '0')}</b><span>{l}</span></div>)}</div>;
}

export function SectionHead({ title, sub, href, linkText = 'View all' }) {
  return (
    <div className="sec-h">
      <div><h2>{title}</h2>{sub && <p>{sub}</p>}</div>
      {href && <Link href={href} className="link row" style={{ gap: 6 }}>{linkText} <Icon name="arrowRight" size="sm" /></Link>}
    </div>
  );
}

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((it, i) => <span key={i} className="row" style={{ gap: 8 }}><Icon name="chevronRight" size="sm" />{it.href ? <Link href={it.href}>{it.label}</Link> : <span style={{ color: 'var(--ink)' }}>{it.label}</span>}</span>)}
    </nav>
  );
}

export function PageHead({ title, sub, crumbs = [] }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <Crumbs items={crumbs.length ? crumbs : [{ label: title }]} />
        <h1>{title}</h1>
        {sub && <p className="muted" style={{ margin: 0 }}>{sub}</p>}
      </div>
    </div>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(([k, label]) => <button key={k} role="tab" aria-selected={value === k} className={value === k ? 'on' : ''} onClick={() => onChange(k)}>{label}</button>)}
    </div>
  );
}

export function Field({ label, error, children, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint && !error && <small className="muted">{hint}</small>}
      {error && <small className="err-text">{error}</small>}
    </label>
  );
}

export function Input({ label, error, hint, className, ...props }) {
  const id = useId();
  return (
    <div className="field">
      {label && <label htmlFor={props.id || id} className="lbl">{label}</label>}
      <input id={props.id || id} className={cx('input', error && 'err', className)} {...props} />
      {hint && !error && <small className="muted">{hint}</small>}
      {error && <small className="err-text">{error}</small>}
    </div>
  );
}

export function VendorLogo({ vendor, lg }) {
  return <span className={cx('vlogo', lg && 'lg')} style={{ background: vendor.color }} aria-hidden="true">{initials(vendor.name)}</span>;
}
export function Avatar({ name, size = 40 }) {
  return <span className="avatar" style={{ background: colorFor(name), width: size, height: size, fontSize: size * 0.36 }} aria-hidden="true">{initials(name)}</span>;
}

export function StatCard({ label, value, icon, delta, tone }) {
  return (
    <div className="stat">
      <div className="top"><span>{label}</span><span className="ic" style={tone ? { background: `var(--${tone}-soft)`, color: `var(--${tone})` } : undefined}><Icon name={icon} /></span></div>
      <b>{value}</b>
      {delta !== undefined && <span className={cx('delta', delta >= 0 ? 'up' : 'down')}>{delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}% <span className="muted" style={{ fontWeight: 500 }}>vs last month</span></span>}
    </div>
  );
}

export function Switch({ checked, onChange, label }) {
  return (
    <label className="row" style={{ gap: 12, cursor: 'pointer' }}>
      <span className="switch"><input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} /><span /></span>
      {label && <span>{label}</span>}
    </label>
  );
}
