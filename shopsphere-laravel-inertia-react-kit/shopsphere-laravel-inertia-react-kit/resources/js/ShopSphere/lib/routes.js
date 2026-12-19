// Central URL map. Mirrors laravel/routes/shopsphere.php — keep them in sync.
// If you use Ziggy you can swap these for route('shopsphere.xxx', params).
const q = params => {
  const s = new URLSearchParams(Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && !v.length)).map(([k, v]) => [k, Array.isArray(v) ? v.join(',') : v])).toString();
  return s ? `?${s}` : '';
};

export const url = {
  home: () => '/',
  shop: params => `/shop${q(params)}`,
  category: (slug, params) => `/category/${slug}${q(params)}`,
  search: (term, params) => `/search${q({ q: term, ...params })}`,
  product: slug => `/product/${slug}`,
  deals: () => '/deals',
  vendors: () => '/vendors',
  vendor: (slug, params) => `/store/${slug}${q(params)}`,
  cart: () => '/cart',
  checkout: () => '/checkout',
  orderSuccess: number => `/checkout/success/${number}`,
  wishlist: () => '/wishlist',
  compare: () => '/compare',
  track: number => `/track-order${q({ order: number })}`,
  about: () => '/about',
  contact: () => '/contact',
  faq: () => '/faq',
  sell: () => '/sell',
  login: redirect => `/login${q({ redirect })}`,
  register: () => '/register',
  forgot: () => '/forgot-password',
  account: () => '/account',
  orders: () => '/account/orders',
  order: number => `/account/orders/${number}`,
  addresses: () => '/account/addresses',
  profile: () => '/account/profile',
  vendorDash: () => '/vendor',
  vendorProducts: () => '/vendor/products',
  vendorProductNew: () => '/vendor/products/create',
  vendorProductEdit: id => `/vendor/products/${id}/edit`,
  vendorOrders: () => '/vendor/orders',
  vendorOrder: number => `/vendor/orders/${number}`,
  vendorEarnings: () => '/vendor/earnings',
  vendorReviews: () => '/vendor/reviews',
  vendorSettings: () => '/vendor/settings',
  admin: () => '/admin',
  adminVendors: () => '/admin/vendors',
  adminProducts: () => '/admin/products',
  adminOrders: () => '/admin/orders',
  adminCustomers: () => '/admin/customers',
  adminCategories: () => '/admin/categories',
  adminPayouts: () => '/admin/payouts',
  adminCoupons: () => '/admin/coupons',
  adminSettings: () => '/admin/settings',
};

export function parseQuery(fullUrl) {
  const i = (fullUrl || '').indexOf('?');
  const sp = new URLSearchParams(i >= 0 ? fullUrl.slice(i + 1) : '');
  const out = {};
  for (const [k, v] of sp) out[k] = v;
  return out;
}
export const pathOf = fullUrl => (fullUrl || '/').split('?')[0];
