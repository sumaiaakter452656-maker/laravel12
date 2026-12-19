import { Head, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import Header from '@/Components/ShopSphere/Header';
import { Footer, MiniCart, Toasts } from '@/Components/ShopSphere/Shell';
import { QuickView } from '@/Components/ShopSphere/ProductCard';
import { useStore } from '@/ShopSphere/lib/store';
import config from '@/ShopSphere/config';

// Storefront shell. Pages opt in with:  Page.layout = page => <StoreLayout>{page}</StoreLayout>
// (Inertia persistent layout, so header state survives navigation.)
export default function StoreLayout({ children }) {
  const { url } = usePage();
  const theme = useStore(s => s.theme);
  useEffect(() => { if (!url.includes('#')) window.scrollTo({ top: 0 }); }, [url.split('?')[0]]);
  return (
    <div className="ss" data-theme={theme}>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <MiniCart />
      <QuickView />
      <Toasts />
    </div>
  );
}

export function Title({ children }) {
  return <Head title={children ? `${children} · ${config.appName}` : config.appName} />;
}
