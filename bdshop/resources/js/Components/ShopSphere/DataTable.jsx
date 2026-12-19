// Reusable admin/vendor table: search, status tabs, sorting, pagination,
// bulk selection and CSV copy. Works on arrays (demo) or server paginators.
import { useMemo, useState } from 'react';
import Icon from './Icon';
import { Pagination, Empty } from './ui';
import { toast } from '@/ShopSphere/lib/actions';
import { cx } from '@/ShopSphere/lib/format';

export default function DataTable({ rows, columns, searchKeys = [], filters, filterKey = 'status', rowKey = 'id', perPage = 10, bulk, empty = 'Nothing here yet', toolbar, exportName }) {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('all');
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(1);
  const [sel, setSel] = useState(new Set());

  const filtered = useMemo(() => {
    let r = rows;
    if (filters && tab !== 'all') r = r.filter(x => (typeof filterKey === 'function' ? filterKey(x) : x[filterKey]) === tab);
    if (q) { const t = q.toLowerCase(); r = r.filter(x => searchKeys.some(k => String(typeof k === 'function' ? k(x) : x[k] ?? '').toLowerCase().includes(t))); }
    if (sort) {
      const col = columns.find(c => c.key === sort.key);
      const get = typeof col.sort === 'function' ? col.sort : x => x[col.key];
      r = [...r].sort((a, b) => { const A = get(a), B = get(b); return (A > B ? 1 : A < B ? -1 : 0) * (sort.dir === 'asc' ? 1 : -1); });
    }
    return r;
  }, [rows, q, tab, sort, columns, filters, filterKey, searchKeys]);

  const last = Math.max(1, Math.ceil(filtered.length / perPage));
  const cur = Math.min(page, last);
  const pageRows = filtered.slice((cur - 1) * perPage, cur * perPage);
  const allOn = pageRows.length > 0 && pageRows.every(r => sel.has(r[rowKey]));
  const toggleAll = () => setSel(s => { const n = new Set(s); pageRows.forEach(r => (allOn ? n.delete(r[rowKey]) : n.add(r[rowKey]))); return n; });
  const toggle = id => setSel(s => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const count = v => rows.filter(x => (typeof filterKey === 'function' ? filterKey(x) : x[filterKey]) === v).length;

  const copyCsv = async () => {
    const cols = columns.filter(c => c.csv !== false);
    const esc = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const text = [cols.map(c => esc(c.label)).join(','), ...filtered.map(r => cols.map(c => esc(c.csv ? c.csv(r) : r[c.key])).join(','))].join('\n');
    try { await navigator.clipboard.writeText(text); toast(`${filtered.length} rows copied as CSV`); } catch { toast('Copy failed', { type: 'err' }); }
  };

  return (
    <div className="stack" style={{ gap: 14 }}>
      {filters && <div className="row" style={{ gap: 6 }}>
        <button className={cx('chip', tab === 'all' && 'on')} onClick={() => { setTab('all'); setPage(1); }}>All ({rows.length})</button>
        {filters.map(([v, l]) => <button key={v} className={cx('chip', tab === v && 'on')} onClick={() => { setTab(v); setPage(1); }}>{l} ({count(v)})</button>)}
      </div>}
      <div className="filters-row">
        <div className="search-field grow" style={{ maxWidth: 360 }}><Icon name="search" size="sm" /><input className="input" style={{ width: '100%' }} placeholder="Search…" value={q} onChange={e => { setQ(e.target.value); setPage(1); }} aria-label="Search table" /></div>
        {toolbar}
        {exportName !== false && <button className="btn ghost sm" onClick={copyCsv}><Icon name="copy" size="sm" />Copy CSV</button>}
      </div>
      {bulk && sel.size > 0 && <div className="notice" style={{ justifyContent: 'space-between' }}><span>{sel.size} selected</span><div className="row" style={{ gap: 8 }}>{bulk.map(([label, fn, danger]) => <button key={label} className={cx('btn sm', danger ? 'danger' : 'ghost')} onClick={() => { fn([...sel]); setSel(new Set()); }}>{label}</button>)}</div></div>}
      <div className="tbl-wrap">
        {pageRows.length ? (
          <table className="tbl stackable">
            <thead><tr>
              {bulk && <th style={{ width: 40 }}><input type="checkbox" checked={allOn} onChange={toggleAll} aria-label="Select all" /></th>}
              {columns.map(c => <th key={c.key} className={c.num ? 'num' : undefined}>{c.sort !== false ? <button onClick={() => setSort(s => ({ key: c.key, dir: s?.key === c.key && s.dir === 'desc' ? 'asc' : 'desc' }))}>{c.label}{sort?.key === c.key && <Icon name={sort.dir === 'asc' ? 'chevronDown' : 'chevronDown'} size="sm" style={{ transform: sort.dir === 'asc' ? 'rotate(180deg)' : undefined }} />}</button> : c.label}</th>)}
            </tr></thead>
            <tbody>{pageRows.map(r => (
              <tr key={r[rowKey]}>
                {bulk && <td data-l="Select"><input type="checkbox" checked={sel.has(r[rowKey])} onChange={() => toggle(r[rowKey])} aria-label="Select row" /></td>}
                {columns.map(c => <td key={c.key} data-l={c.label} className={c.num ? 'num' : undefined}>{c.render ? c.render(r) : r[c.key]}</td>)}
              </tr>
            ))}</tbody>
          </table>
        ) : <Empty icon="search" title={q ? 'No matches' : empty} text={q ? `Nothing matches “${q}”.` : undefined} />}
        {filtered.length > 0 && <div className="tbl-foot"><span>Showing {(cur - 1) * perPage + 1}–{Math.min(filtered.length, cur * perPage)} of {filtered.length}</span>{last > 1 && <div style={{ marginTop: -32 }}><Pagination current={cur} last={last} onPage={setPage} /></div>}</div>}
      </div>
    </div>
  );
}
