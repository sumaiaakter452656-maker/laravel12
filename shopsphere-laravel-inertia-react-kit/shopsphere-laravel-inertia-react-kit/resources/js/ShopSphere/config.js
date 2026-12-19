// ShopSphere frontend configuration.
// Values can be overridden from Laravel by sharing `shopsphere` through
// HandleInertiaRequests::share() or by setting window.ShopSphereConfig
// in the Blade root view before the app boots.
const injected = (typeof window !== 'undefined' && window.ShopSphereConfig) || {};

const config = {
  appName: 'ShopSphere',
  tagline: 'Thousands of independent sellers. One cart.',
  // 'demo'   → everything runs in the browser from resources/js/ShopSphere/data
  //            and localStorage (no backend needed).
  // 'server' → actions POST to the Laravel routes in laravel/routes/shopsphere.php
  //            and pages render the props your controllers pass.
  mode: 'demo',
  currency: { code: 'USD', symbol: '$', locale: 'en-US' },
  freeShippingThreshold: 75,
  taxRate: 0.05,
  commissionRate: 0.10,
  supportEmail: 'support@shopsphere.example',
  supportPhone: '+1 (555) 010-2040',
  ...injected,
};

export default config;
export const isDemo = () => config.mode === 'demo';
