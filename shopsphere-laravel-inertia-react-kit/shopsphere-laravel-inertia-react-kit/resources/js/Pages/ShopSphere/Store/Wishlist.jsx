import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { PageHead, Empty } from '@/Components/ShopSphere/ui';
import { productById } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore, setState } from '@/ShopSphere/lib/store';
import { addToCart, toast } from '@/ShopSphere/lib/actions';
import { money } from '@/ShopSphere/lib/format';

export default function Wishlist() {
  const ids = useStore(s => s.wishlist);
  const items = ids.map(productById).filter(Boolean);
  const total = items.reduce((s, p) => s + p.price, 0);
  const addAll = () => {
    const ok = items.filter(p => p.stock > 0 && !p.sizes.length);
    ok.forEach(p => addToCart(p, { silent: true }));
    toast(ok.length < items.length ? `${ok.length} added — choose sizes for the rest` : `${ok.length} items added to cart`, { action: { label: 'View cart', href: url.cart() } });
  };
  return (
    <>
      <Title>Wishlist</Title>
      <PageHead title="Your wishlist" sub={items.length ? `${items.length} saved item${items.length > 1 ? 's' : ''} · ${money(total)} total` : 'Save things you love and come back to them later'} crumbs={[{ label: 'Wishlist' }]} />
      <div className="wrap" style={{ paddingBottom: 56 }}>
        {items.length ? <>
          <div className="row" style={{ marginBottom: 20 }}>
            <button className="btn" onClick={addAll}><Icon name="cart" size="sm" />Add all to cart</button>
            <button className="btn ghost" onClick={() => setState({ wishlist: [] })}>Clear wishlist</button>
          </div>
          <div className="p-grid">{items.map(p => <ProductCard key={p.id} product={p} />)}</div>
        </> : <Empty icon="heart" title="No saved items yet" text="Tap the heart on any product to save it here." action={<Link href={url.shop()} className="btn">Discover products</Link>} />}
      </div>
    </>
  );
}
Wishlist.layout = page => <StoreLayout>{page}</StoreLayout>;
