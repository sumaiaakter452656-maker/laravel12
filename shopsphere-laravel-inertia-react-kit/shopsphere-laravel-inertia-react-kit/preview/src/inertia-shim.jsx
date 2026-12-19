// Minimal stand-in for @inertiajs/react so the ShopSphere pages can run as a
// standalone single-page demo (no Laravel). Routing uses the URL hash.
// In your Laravel app the real @inertiajs/react package is used instead.
import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';

const PageCtx = createContext({ url: '/', props: {}, component: '' });
let navigate = () => {};
export const _setNavigator = fn => { navigate = fn; };
export const _PageProvider = PageCtx.Provider;

const withData = (href, data) => {
  if (!data || !Object.keys(data).length) return href;
  const [p, q = ''] = href.split('?');
  const sp = new URLSearchParams(q);
  Object.entries(data).forEach(([k, v]) => (v === undefined || v === null || v === '' ? sp.delete(k) : sp.set(k, v)));
  const s = sp.toString();
  return s ? `${p}?${s}` : p;
};

export const router = {
  visit(href, opts = {}) { navigate(withData(String(href), opts.method && opts.method !== 'get' ? null : opts.data), opts); },
  get(href, data, opts = {}) { navigate(withData(String(href), data), opts); },
  post(href, data, opts = {}) { console.warn('[preview] POST', href, data); opts.onSuccess?.(); opts.onFinish?.(); },
  put(href, data, opts = {}) { console.warn('[preview] PUT', href, data); opts.onSuccess?.(); opts.onFinish?.(); },
  patch(href, data, opts = {}) { console.warn('[preview] PATCH', href, data); opts.onSuccess?.(); opts.onFinish?.(); },
  delete(href, opts = {}) { console.warn('[preview] DELETE', href); opts.onSuccess?.(); opts.onFinish?.(); },
  reload() { navigate(null, { preserveState: true }); },
};

export function Link({ href, method, data, as, preserveScroll, preserveState, replace, onClick, children, ...rest }) {
  const go = e => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    if (method && method !== 'get') return router[method](href, data);
    router.visit(href, { data, preserveScroll, preserveState, replace });
  };
  if (as === 'button') return <button type="button" onClick={go} {...rest}>{children}</button>;
  return <a href={`#${href}`} onClick={go} {...rest}>{children}</a>;
}

export function Head({ title, children }) {
  useEffect(() => { if (title) document.title = title; }, [title]);
  return null;
}

export const usePage = () => useContext(PageCtx);

export function useForm(initial = {}) {
  const [data, setDataState] = useState(initial);
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [wasSuccessful, setOk] = useState(false);
  const init = useRef(initial);
  const setData = useCallback((k, v) => setDataState(d => (typeof k === 'object' ? k : typeof k === 'function' ? k(d) : { ...d, [k]: v })), []);
  const send = method => (href, opts = {}) => { setProcessing(true); router[method](href, data, { ...opts, onSuccess: () => { setOk(true); opts.onSuccess?.(); }, onFinish: () => { setProcessing(false); opts.onFinish?.(); } }); };
  return {
    data, setData, errors, processing, wasSuccessful, hasErrors: Object.keys(errors).length > 0,
    setError: (k, v) => setErrors(e => (typeof k === 'object' ? { ...e, ...k } : { ...e, [k]: v })),
    clearErrors: (...ks) => setErrors(e => (ks.length ? Object.fromEntries(Object.entries(e).filter(([k]) => !ks.includes(k))) : {})),
    reset: (...ks) => setDataState(d => (ks.length ? { ...d, ...Object.fromEntries(ks.map(k => [k, init.current[k]])) } : init.current)),
    post: send('post'), put: send('put'), patch: send('patch'), delete: send('delete'), get: send('get'),
  };
}
