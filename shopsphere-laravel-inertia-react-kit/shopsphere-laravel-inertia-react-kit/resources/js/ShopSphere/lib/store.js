// Tiny global store (no dependencies) shared by every ShopSphere page.
// It survives Inertia page swaps because it lives at module level, and it
// persists cart / wishlist / compare / demo session to localStorage.
import { useSyncExternalStore, useRef } from 'react';
import { products, productById, vendorById } from '../data/catalog';
import { orders } from '../data/ops';

const KEY = 'shopsphere:v1';
const PERSIST = ['cart', 'wishlist', 'compare', 'user', 'coupon', 'recent', 'addresses', 'placed', 'orderPatch', 'catalogPatch', 'theme', 'following', 'myReviews', 'vendorStatus'];

const initial = {
  cart: [], wishlist: [], compare: [], user: null, coupon: null, recent: [],
  addresses: [], placed: [], orderPatch: {}, catalogPatch: { added: [], patched: {}, removed: [] },
  theme: 'light', following: [], myReviews: [], vendorStatus: {},
  toasts: [], cartOpen: false, quickView: null, menuOpen: false,
};

function load() {
  try {
    const raw = typeof localStorage !== 'undefined' && localStorage.getItem(KEY);
    if (!raw) return { ...initial };
    const saved = JSON.parse(raw);
    return { ...initial, ...Object.fromEntries(PERSIST.filter(k => k in saved).map(k => [k, saved[k]])) };
  } catch { return { ...initial }; }
}

let state = load();
const listeners = new Set();
let version = 0;

// Re-apply demo mutations (vendor product edits, placed orders, status changes) onto the demo data.
function hydrateDemoData() {
  const { added, patched, removed } = state.catalogPatch;
  for (const p of added) if (!productById(p.id)) products.push(p);
  for (const [id, patch] of Object.entries(patched)) { const p = productById(id); if (p) Object.assign(p, patch); }
  for (const id of removed) { const i = products.findIndex(p => p.id === id); if (i >= 0) products.splice(i, 1); }
  for (const o of [...state.placed].reverse()) if (!orders.some(x => x.number === o.number)) orders.unshift(o);
  for (const [id, st] of Object.entries(state.vendorStatus)) { const v = vendorById(id); if (v) v.status = st; }
  for (const [num, st] of Object.entries(state.orderPatch)) { const o = orders.find(x => x.number === num); if (o) Object.assign(o, st); }
}
hydrateDemoData();

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(PERSIST.map(k => [k, state[k]])))); } catch { /* storage unavailable */ }
}

export function getState() { return state; }
export function setState(patch) {
  const next = typeof patch === 'function' ? patch(state) : patch;
  state = { ...state, ...next };
  version++;
  persist();
  listeners.forEach(l => l());
}
export function subscribe(l) { listeners.add(l); return () => listeners.delete(l); }
export const bump = () => { version++; listeners.forEach(l => l()); };

// useStore(selector) — re-renders only when the selected slice changes (shallow compare for arrays/objects).
export function useStore(selector = s => s) {
  const cache = useRef({ v: -1, val: undefined });
  const get = () => {
    const val = selector(state);
    const c = cache.current;
    if (c.v !== -1 && shallowEq(c.val, val)) return c.val;
    cache.current = { v: version, val };
    return val;
  };
  return useSyncExternalStore(subscribe, get, get);
}
// Subscribe to every change (used by pages that read mutable demo data such as orders/products).
export function useVersion() { return useSyncExternalStore(subscribe, () => version, () => version); }

function shallowEq(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every(k => Object.is(a[k], b[k]));
}

// Theme handling: applied to the .ss root by the layouts.
export const useTheme = () => useStore(s => s.theme);
