// All user-facing actions live here so the UI never cares whether it is
// running in demo mode (browser only) or server mode (Laravel endpoints).
import { router } from '@inertiajs/react';
import config, { isDemo } from '../config';
import { getState, setState, useStore, bump } from './store';
import { products, productById, vendorById, coupons, shippingMethods } from '../data/catalog';
import { orders } from '../data/ops';
import { url } from './routes';
import { money } from './format';

let toastId = 0;
export function toast(message, opts = {}) {
  const id = ++toastId;
  setState(s => ({ toasts: [...s.toasts.slice(-2), { id, message, type: opts.type || 'ok', action: opts.action }] }));
  setTimeout(() => setState(s => ({ toasts: s.toasts.filter(t => t.id !== id) })), opts.duration || 3200);
}
export const dismissToast = id => setState(s => ({ toasts: s.toasts.filter(t => t.id !== id) }));

// ---------------- UI ----------------
export const openCart = () => setState({ cartOpen: true });
export const closeCart = () => setState({ cartOpen: false });
export const openQuickView = id => setState({ quickView: id });
export const closeQuickView = () => setState({ quickView: null });
export const toggleTheme = () => setState(s => ({ theme: s.theme === 'dark' ? 'light' : 'dark' }));

// ---------------- Cart ----------------
const lineKey = (id, color, size) => [id, color || '', size || ''].join('|');

export function addToCart(product, { qty = 1, color, size, silent, open = true } = {}) {
  if (!product || product.stock <= 0) { toast('This item is out of stock', { type: 'err' }); return false; }
  if (product.sizes?.length && !size) { toast('Please choose a size first', { type: 'err' }); return false; }
  const c = color ?? product.colors?.[0]?.[0];
  const key = lineKey(product.id, c, size);
  setState(s => {
    const existing = s.cart.find(l => l.key === key);
    const cart = existing
      ? s.cart.map(l => l.key === key ? { ...l, qty: Math.min(product.stock, l.qty + qty) } : l)
      : [...s.cart, { key, productId: product.id, qty: Math.min(product.stock, qty), color: c, size: size || null, addedAt: Date.now() }];
    return { cart, cartOpen: open && !silent ? true : s.cartOpen };
  });
  if (!open && !silent) toast(`Added to cart: ${product.name}`, { action: { label: 'View cart', href: url.cart() } });
  return true;
}
export function updateQty(key, qty) {
  setState(s => ({ cart: s.cart.map(l => { if (l.key !== key) return l; const p = productById(l.productId); return { ...l, qty: Math.max(1, Math.min(p?.stock || 99, qty)) }; }) }));
}
export function removeFromCart(key) {
  const line = getState().cart.find(l => l.key === key);
  setState(s => ({ cart: s.cart.filter(l => l.key !== key) }));
  if (line) toast('Item removed', { type: 'ok', action: { label: 'Undo', run: () => setState(s => ({ cart: [...s.cart, line] })) } });
}
export const clearCart = () => setState({ cart: [], coupon: null });
export function saveForLater(key) {
  const line = getState().cart.find(l => l.key === key);
  if (!line) return;
  setState(s => ({ cart: s.cart.filter(l => l.key !== key), wishlist: s.wishlist.includes(line.productId) ? s.wishlist : [...s.wishlist, line.productId] }));
  toast('Moved to your wishlist');
}

export function resolveLines(cart) {
  return cart.map(l => ({ ...l, product: productById(l.productId) })).filter(l => l.product).map(l => ({ ...l, vendor: vendorById(l.product.vendorId), lineTotal: l.product.price * l.qty }));
}
export function groupByVendor(lines) {
  const map = new Map();
  for (const l of lines) { if (!map.has(l.vendor.id)) map.set(l.vendor.id, { vendor: l.vendor, lines: [], subtotal: 0 }); const g = map.get(l.vendor.id); g.lines.push(l); g.subtotal += l.lineTotal; }
  return [...map.values()];
}
export function computeTotals(lines, { coupon, shippingId = 'standard', payment } = {}) {
  const subtotal = lines.reduce((s, l) => s + l.lineTotal, 0);
  const groups = groupByVendor(lines);
  const method = shippingMethods.find(m => m.id === shippingId) || shippingMethods[0];
  const c = coupon ? coupons.find(x => x.code === coupon) : null;
  let shipping = groups.length ? method.price * groups.length : 0;
  if (method.id === 'standard' && subtotal >= config.freeShippingThreshold) shipping = 0;
  if (c?.type === 'shipping' && subtotal >= c.min) shipping = 0;
  let discount = 0;
  if (c?.type === 'percent' && subtotal >= c.min) discount = subtotal * c.value / 100;
  if (c?.type === 'fixed' && subtotal >= c.min) discount = Math.min(subtotal, c.value);
  const fee = payment === 'cod' ? 2 : 0;
  const tax = (subtotal - discount) * config.taxRate;
  const r = n => Math.round(n * 100) / 100;
  return { subtotal: r(subtotal), shipping: r(shipping), discount: r(discount), tax: r(tax), fee, total: r(subtotal - discount + shipping + tax + fee), count: lines.reduce((s, l) => s + l.qty, 0), groups, coupon: c, toFree: Math.max(0, config.freeShippingThreshold - subtotal) };
}
export function useCart(opts) {
  const cart = useStore(s => s.cart);
  const coupon = useStore(s => s.coupon);
  const lines = resolveLines(cart);
  return { lines, totals: computeTotals(lines, { coupon, ...opts }), coupon };
}

export function applyCoupon(code) {
  const c = coupons.find(x => x.code.toLowerCase() === String(code).trim().toLowerCase());
  if (!c) return { ok: false, message: 'That code is not valid.' };
  if (!c.active || new Date(c.expires) < new Date()) return { ok: false, message: 'That code has expired.' };
  const subtotal = computeTotals(resolveLines(getState().cart)).subtotal;
  if (subtotal < c.min) return { ok: false, message: `Spend ${money(c.min)} or more to use ${c.code}.` };
  setState({ coupon: c.code });
  return { ok: true, message: `${c.code} applied — ${c.description}.` };
}
export const removeCoupon = () => setState({ coupon: null });

// ---------------- Wishlist / compare / recently viewed / follow ----------------
export function toggleWishlist(id) {
  const has = getState().wishlist.includes(id);
  setState(s => ({ wishlist: has ? s.wishlist.filter(x => x !== id) : [...s.wishlist, id] }));
  toast(has ? 'Removed from wishlist' : 'Saved to wishlist', { action: has ? undefined : { label: 'View', href: url.wishlist() } });
}
export function toggleCompare(id) {
  const list = getState().compare;
  if (list.includes(id)) { setState({ compare: list.filter(x => x !== id) }); return; }
  if (list.length >= 4) { toast('You can compare up to 4 products', { type: 'err' }); return; }
  setState({ compare: [...list, id] });
  toast('Added to compare', { action: { label: 'Compare', href: url.compare() } });
}
export const addRecent = id => setState(s => ({ recent: [id, ...s.recent.filter(x => x !== id)].slice(0, 12) }));
export function toggleFollow(vendorId) {
  const has = getState().following.includes(vendorId);
  setState(s => ({ following: has ? s.following.filter(x => x !== vendorId) : [...s.following, vendorId] }));
  toast(has ? 'Unfollowed store' : 'Following this store');
}

// ---------------- Auth ----------------
// Demo accounts: any password works. Emails decide the role.
export const DEMO_ACCOUNTS = [
  { role: 'customer', email: 'ava@shopsphere.example', name: 'Ava Rahman' },
  { role: 'vendor', email: 'vendor@shopsphere.example', name: 'Ingrid Halvorsen', vendorId: 1 },
  { role: 'admin', email: 'admin@shopsphere.example', name: 'Sam Admin' },
];
function demoUser(email, name) {
  const known = DEMO_ACCOUNTS.find(a => a.email === email.toLowerCase());
  if (known) return { id: known.role === 'customer' ? 1 : 900 + DEMO_ACCOUNTS.indexOf(known), ...known };
  return { id: 1, role: 'customer', email, name: name || email.split('@')[0].replace(/\W+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) };
}
export const homeFor = user => (user?.role === 'admin' ? url.admin() : user?.role === 'vendor' ? url.vendorDash() : url.account());

export function login({ email, password, remember }, { redirect, onError } = {}) {
  if (!isDemo()) return router.post('/login', { email, password, remember }, { onError });
  const user = demoUser(email);
  setState({ user });
  toast(`Welcome back, ${user.name.split(' ')[0]}`);
  router.visit(redirect || homeFor(user));
}
export function register(data, { onError } = {}) {
  if (!isDemo()) return router.post('/register', data, { onError });
  const user = { id: 1, role: data.role === 'vendor' ? 'vendor' : 'customer', email: data.email, name: data.name, vendorId: data.role === 'vendor' ? 1 : undefined };
  setState({ user });
  toast('Your account is ready');
  router.visit(homeFor(user));
}
export function logout() {
  if (!isDemo()) return router.post('/logout');
  setState({ user: null });
  toast('You have been signed out');
  router.visit(url.home());
}

// ---------------- Checkout ----------------
export function placeOrder(form, { onError } = {}) {
  const st = getState();
  const lines = resolveLines(st.cart);
  if (!lines.length) return;
  const totals = computeTotals(lines, { coupon: st.coupon, shippingId: form.shipping, payment: form.payment });
  const payload = { ...form, coupon: st.coupon, items: lines.map(l => ({ product_id: l.productId, qty: l.qty, color: l.color, size: l.size })) };
  if (!isDemo()) return router.post('/checkout', payload, { onError, onSuccess: () => clearCart() });

  const number = `SS-${240141 + st.placed.length}`;
  const order = {
    number, date: new Date().toISOString(),
    customer: { id: st.user?.id || 0, name: `${form.firstName} ${form.lastName}`.trim(), email: form.email, phone: form.phone },
    status: 'pending', payment: form.payment === 'cod' ? 'pending' : 'paid',
    method: { card: 'Card', wallet: 'Wallet', cod: 'Cash on delivery' }[form.payment],
    items: lines.map(l => ({ productId: l.productId, name: l.product.name, art: l.product.art, color: l.product.color, vendorId: l.product.vendorId, price: l.product.price, qty: l.qty, variant: [l.color, l.size].filter(Boolean).join(' / ') })),
    subtotal: totals.subtotal, shipping: totals.shipping, tax: totals.tax, discount: totals.discount, total: totals.total,
    address: { line1: form.address, city: form.city, state: form.state, zip: form.zip, country: form.country },
    shippingMethod: shippingMethods.find(m => m.id === form.shipping)?.name, tracking: null, notes: form.notes,
  };
  // Decrement stock in the demo catalog.
  const patched = { ...st.catalogPatch.patched };
  for (const l of lines) { l.product.stock = Math.max(0, l.product.stock - l.qty); l.product.sold += l.qty; patched[l.productId] = { ...(patched[l.productId] || {}), stock: l.product.stock, sold: l.product.sold }; }
  orders.unshift(order);
  const addresses = form.saveAddress && !st.addresses.some(a => a.line1 === form.address)
    ? [...st.addresses, { id: Date.now(), label: 'Home', name: order.customer.name, phone: form.phone, line1: form.address, city: form.city, state: form.state, zip: form.zip, country: form.country, default: !st.addresses.length }]
    : st.addresses;
  setState({ placed: [order, ...st.placed], cart: [], coupon: null, addresses, catalogPatch: { ...st.catalogPatch, patched } });
  router.visit(url.orderSuccess(number));
}

// ---------------- Orders / products (vendor + admin) ----------------
export function updateOrderStatus(number, status, extra = {}) {
  const o = orders.find(x => x.number === number);
  if (!o) return;
  const patch = { status, ...extra };
  if (status === 'shipped' && !o.tracking) patch.tracking = `1Z${Math.floor(Math.random() * 9e7)}`;
  if (status === 'cancelled') patch.payment = 'refunded';
  Object.assign(o, patch);
  if (!isDemo()) router.patch(`/orders/${number}`, patch, { preserveScroll: true });
  setState(s => ({ orderPatch: { ...s.orderPatch, [number]: { ...(s.orderPatch[number] || {}), ...patch } } }));
  toast(`Order ${number} marked ${status.replace(/_/g, ' ')}`);
}

export function saveProduct(data) {
  const st = getState();
  const cp = { ...st.catalogPatch, added: [...st.catalogPatch.added], patched: { ...st.catalogPatch.patched } };
  if (!isDemo()) {
    return data.id ? router.put(`/vendor/products/${data.id}`, data) : router.post('/vendor/products', data);
  }
  if (data.id && productById(data.id)) {
    const p = productById(data.id);
    Object.assign(p, data);
    const inAdded = cp.added.findIndex(x => x.id === data.id);
    if (inAdded >= 0) cp.added[inAdded] = { ...p }; else cp.patched[data.id] = { ...(cp.patched[data.id] || {}), ...data };
    toast('Product updated');
  } else {
    const id = Math.max(...products.map(p => p.id)) + 1;
    const p = { tags: ['new'], sold: 0, rating: 0, reviewsCount: 0, colors: [], sizes: [], images: [], specs: {}, createdAt: new Date().toISOString(), dealEndsAt: null, ...data, id, sku: data.sku || `SS-${String(data.vendorId).padStart(2, '0')}-${1000 + id}` };
    products.push(p);
    cp.added.push(p);
    toast('Product created');
  }
  setState({ catalogPatch: cp });
}
export function deleteProduct(id) {
  const i = products.findIndex(p => p.id === id);
  if (i < 0) return;
  products.splice(i, 1);
  if (!isDemo()) router.delete(`/vendor/products/${id}`, { preserveScroll: true });
  setState(s => ({ catalogPatch: { ...s.catalogPatch, added: s.catalogPatch.added.filter(p => p.id !== id), removed: [...s.catalogPatch.removed, id] }, cart: s.cart.filter(l => l.productId !== id), wishlist: s.wishlist.filter(x => x !== id) }));
  toast('Product deleted');
}
export function setProductStatus(id, status) {
  const p = productById(id);
  if (!p) return;
  p.status = status;
  if (!isDemo()) router.patch(`/admin/products/${id}`, { status }, { preserveScroll: true });
  setState(s => ({ catalogPatch: { ...s.catalogPatch, patched: { ...s.catalogPatch.patched, [id]: { ...(s.catalogPatch.patched[id] || {}), status } } } }));
  toast(`Product ${status === 'active' ? 'approved' : status}`);
}
export function setVendorStatus(id, status) {
  const v = vendorById(id);
  if (v) v.status = status;
  if (!isDemo()) router.patch(`/admin/vendors/${id}`, { status }, { preserveScroll: true });
  setState(s => ({ vendorStatus: { ...s.vendorStatus, [id]: status } }));
  toast(`Vendor ${status}`);
}

export function addReview(productId, review) {
  if (!isDemo()) return router.post(`/product/${productId}/reviews`, review, { preserveScroll: true });
  setState(s => ({ myReviews: [{ ...review, id: Date.now(), productId, date: new Date().toISOString(), author: s.user?.name || 'You', verified: true, helpful: 0 }, ...s.myReviews] }));
  toast('Thanks! Your review has been posted');
}

export function saveAddress(addr) {
  setState(s => {
    let list = addr.id ? s.addresses.map(a => a.id === addr.id ? addr : a) : [...s.addresses, { ...addr, id: Date.now() }];
    if (addr.default || list.length === 1) list = list.map(a => ({ ...a, default: a.id === (addr.id || list[list.length - 1].id) }));
    return { addresses: list };
  });
  toast('Address saved');
}
export const deleteAddress = id => { setState(s => ({ addresses: s.addresses.filter(a => a.id !== id) })); toast('Address removed'); };
export const updateProfile = data => { setState(s => ({ user: { ...s.user, ...data } })); toast('Profile updated'); };

// Generic form submit: posts to Laravel in server mode, runs `demo()` otherwise.
export function submit(endpoint, data, demo, opts = {}) {
  if (!isDemo()) return router.post(endpoint, data, opts);
  setTimeout(() => { demo?.(); bump(); }, 450);
}
