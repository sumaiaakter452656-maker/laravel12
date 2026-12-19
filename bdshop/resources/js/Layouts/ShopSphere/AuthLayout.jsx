import { Link } from '@inertiajs/react';
import { Logo } from '@/Components/ShopSphere/Header';
import { Toasts } from '@/Components/ShopSphere/Shell';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import { products } from '@/ShopSphere/data/catalog';
import { useStore } from '@/ShopSphere/lib/store';

export default function AuthLayout({ children, heading = 'One account for every store on ShopSphere.' }) {
  const theme = useStore(s => s.theme);
  const picks = [products[0], products[16], products[27]];
  return (
    <div className="ss" data-theme={theme}>
      <div className="auth">
        <aside className="auth-art">
          <Logo />
          <div style={{ position: 'relative', height: 300, margin: '30px 0' }}>
            <div className="hero-orb" style={{ inset: '0 18%' }} />
            {picks.map((p, i) => (
              <div key={p.id} className="hero-float" style={{ width: 150, height: 150, left: ['4%', '58%', '30%'][i], top: ['6%', '18%', '52%'][i], transform: `rotate(${[-6, 5, -2][i]}deg)` }}><ProductArt product={p} label={false} /></div>
            ))}
          </div>
          <div>
            <h2>{heading}</h2>
            <div className="row" style={{ gap: 20, color: '#c9d2ff', marginTop: 16 }}>
              <span className="row" style={{ gap: 8 }}><Icon name="shield" size="sm" />Buyer guarantee</span>
              <span className="row" style={{ gap: 8 }}><Icon name="truck" size="sm" />Tracked delivery</span>
            </div>
          </div>
        </aside>
        <div className="auth-form">
          <div>
            <div className="show-sm" style={{ marginBottom: 24 }}><Logo /></div>
            {children}
            <p className="muted small" style={{ marginTop: 28 }}><Link href="/" className="link">← Back to the store</Link></p>
          </div>
        </div>
      </div>
      <Toasts />
    </div>
  );
}
