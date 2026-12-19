import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { _setNavigator, _PageProvider } from '@inertiajs/react';
import routes from './routes';
import '../../public/shopsphere/css/shopsphere.css';

const pages = import.meta.glob('../../resources/js/Pages/ShopSphere/**/*.jsx', { eager: true });
const resolve = name => pages[`../../resources/js/Pages/ShopSphere/${name}.jsx`]?.default;

function match(path) {
  for (const [pattern, name] of routes) {
    const ps = pattern.split('/').filter(Boolean), us = path.split('/').filter(Boolean);
    if (ps.length !== us.length) continue;
    const params = {};
    if (ps.every((p, i) => (p.startsWith(':') ? ((params[p.slice(1)] = decodeURIComponent(us[i])), true) : p === us[i]))) return { name, params };
  }
  return { name: 'Store/NotFound', params: {} };
}
const current = () => (location.hash.replace(/^#/, '') || '/').replace(/^([^/])/, '/$1');

function App() {
  const [page, setPage] = useState(() => ({ url: current(), keep: false }));
  useEffect(() => {
    _setNavigator((href, opts = {}) => {
      if (href === null) return setPage(p => ({ ...p, keep: true, n: (p.n || 0) + 1 }));
      const next = `#${href}`;
      if (opts.replace) history.replaceState(null, '', next); else history.pushState(null, '', next);
      setPage({ url: href, keep: !!opts.preserveState });
      if (!opts.preserveScroll && !opts.preserveState) window.scrollTo({ top: 0 });
    });
    const onPop = () => setPage({ url: current(), keep: false });
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => { window.removeEventListener('popstate', onPop); window.removeEventListener('hashchange', onPop); };
  }, []);
  const path = page.url.split('?')[0];
  const { name, params } = match(path);
  const Page = resolve(name) || resolve('Store/NotFound');
  const ctx = { url: page.url, component: `ShopSphere/${name}`, props: { ...params } };
  const el = <Page key={page.keep ? name : page.url} {...params} />;
  return <_PageProvider value={ctx}>{Page.layout ? Page.layout(el) : el}</_PageProvider>;
}

createRoot(document.getElementById('app')).render(<StrictMode><App /></StrictMode>);
