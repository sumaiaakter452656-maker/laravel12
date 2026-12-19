import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { queryProducts } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';

export default function NotFound({ status = 404 }) {
  const title = { 404: 'We couldn’t find that page', 403: 'You don’t have access to this page', 500: 'Something went wrong on our side', 503: 'We’ll be right back' }[status] || 'Something went wrong';
  return (
    <>
      <Title>{title}</Title>
      <div className="wrap notfound">
        <b>{status}</b>
        <h1 style={{ fontSize: 32 }}>{title}</h1>
        <p className="muted">The link may be broken or the item may have been removed by its seller.</p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 20 }}>
          <Link href={url.home()} className="btn"><Icon name="home" size="sm" />Go to homepage</Link>
          <Link href={url.shop()} className="btn ghost">Browse products</Link>
        </div>
      </div>
      <section className="section soft"><div className="wrap"><h2>Popular right now</h2><div className="p-grid cols-5" style={{ marginTop: 18 }}>{queryProducts({ sort: 'popular' }).slice(0, 5).map(p => <ProductCard key={p.id} product={p} />)}</div></div></section>
    </>
  );
}
NotFound.layout = page => <StoreLayout>{page}</StoreLayout>;
