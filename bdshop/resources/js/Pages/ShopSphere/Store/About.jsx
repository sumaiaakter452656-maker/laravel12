import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { PageHead } from '@/Components/ShopSphere/ui';
import { vendors, products, categories } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { compact } from '@/ShopSphere/lib/format';
import config from '@/ShopSphere/config';

export default function About() {
  return (
    <>
      <Title>About us</Title>
      <PageHead title={`About ${config.appName}`} sub="A marketplace built for independent sellers and the people who love what they make." crumbs={[{ label: 'About' }]} />
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)', alignItems: 'center' }}>
          <div>
            <h2>One cart. Many makers.</h2>
            <p>{config.appName} brings small and mid-sized shops together in a single, trustworthy marketplace. Shoppers get the variety of thousands of independent sellers with the convenience of one account, one checkout and one place to track every parcel.</p>
            <p>Sellers get a professional storefront, simple listing tools, clear fees and fast payouts — without having to build and market a website on their own.</p>
            <Link href={url.sell()} className="btn">Start selling<Icon name="arrowRight" size="sm" /></Link>
          </div>
          <div className="stats" style={{ gridTemplateColumns: 'repeat(2, minmax(0,1fr))' }}>
            {[['Stores', vendors.length, 'store'], ['Products', products.length, 'tag'], ['Categories', categories.length, 'layers'], ['Orders shipped', compact(vendors.reduce((s, v) => s + v.sales, 0)), 'truck']].map(([l, v, i]) => <div key={l} className="stat"><div className="top"><span>{l}</span><span className="ic"><Icon name={i} /></span></div><b>{v}</b></div>)}
          </div>
        </div>
        <h2 style={{ marginTop: 56 }}>How it works</h2>
        <div className="perks" style={{ marginTop: 16 }}>
          {[['store', 'Sellers list', 'Verified stores add products, set prices and manage stock.'], ['cart', 'You shop', 'Mix items from any store into one cart and pay once.'], ['truck', 'Stores ship', 'Each store ships its parcel directly, with tracking.'], ['shield', 'We protect', 'The buyer guarantee covers every order end to end.']].map(([i, t, s]) => <div key={t} className="perk" style={{ alignItems: 'flex-start' }}><span className="ic"><Icon name={i} /></span><div><b>{t}</b><span>{s}</span></div></div>)}
        </div>
      </div>
    </>
  );
}
About.layout = page => <StoreLayout>{page}</StoreLayout>;
