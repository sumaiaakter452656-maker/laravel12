import { Link } from '@inertiajs/react';
import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import ProductArt from '@/Components/ShopSphere/ProductArt';
import ProductCard from '@/Components/ShopSphere/ProductCard';
import { VendorCard } from '@/Components/ShopSphere/Shell';
import { SectionHead, Countdown, Tabs } from '@/Components/ShopSphere/ui';
import { categories as demoCategories, products as demoProducts, vendors as demoVendors, queryProducts, productById } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useStore, useVersion } from '@/ShopSphere/lib/store';
import { money, compact } from '@/ShopSphere/lib/format';
import config from '@/ShopSphere/config';

// Props (server mode): categories, vendors, featured, deals, newArrivals, topRated
export default function Home(props) {
  useVersion();
  const categories = props.categories || demoCategories;
  const vendors = props.vendors || demoVendors;
  const deals = props.deals || queryProducts({ deal: '1', sort: 'popular' }).filter(p => p.dealEndsAt).slice(0, 10);
  const lists = {
    best: props.featured || queryProducts({ sort: 'popular' }).slice(0, 10),
    new: props.newArrivals || queryProducts({ sort: 'newest' }).slice(0, 10),
    top: props.topRated || queryProducts({ sort: 'rating' }).slice(0, 10),
  };
  const [tab, setTab] = useState('best');
  const recent = useStore(s => s.recent).map(productById).filter(Boolean).slice(0, 6);
  const heroPicks = [demoProducts[0], demoProducts[16], demoProducts[27], demoProducts[6]];
  const dealEnd = deals.reduce((m, p) => (!m || new Date(p.dealEndsAt) < new Date(m) ? p.dealEndsAt : m), null);
  const countIn = slug => demoProducts.filter(p => p.category === slug && p.status === 'active').length;

  return (
    <>
      <Title />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="tag"><Icon name="zap" size="sm" />Winter flash sale — up to 40% off</span>
            <h1>Every independent shop you love, in one cart.</h1>
            <p className="lead">Discover {demoProducts.length}+ products from {vendors.length} verified sellers. One checkout, tracked delivery from every store, and a buyer guarantee on every order.</p>
            <div className="row" style={{ marginTop: 28 }}>
              <Link href={url.shop()} className="btn lg">Start shopping<Icon name="arrowRight" size="sm" /></Link>
              <Link href={url.sell()} className="btn lg ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.3)' }}>Open a store</Link>
            </div>
            <div className="hero-stats">
              <div><b>{compact(vendors.reduce((s, v) => s + v.sales, 0))}+</b><span>orders delivered</span></div>
              <div><b>{vendors.length}</b><span>verified stores</span></div>
              <div><b>4.8/5</b><span>average seller rating</span></div>
            </div>
          </div>
          <div className="hero-stage" aria-hidden="true">
            <div className="hero-orb" />
            {heroPicks.map((p, i) => (
              <Link key={p.id} href={url.product(p.slug)} className="hero-float" tabIndex={-1}
                style={{ width: ['44%', '34%', '30%', '28%'][i], aspectRatio: '1', left: ['6%', '58%', '52%', '10%'][i], top: ['8%', '2%', '56%', '62%'][i], transform: `rotate(${[-5, 6, -3, 4][i]}deg)` }}>
                <ProductArt product={p} label={false} />
              </Link>
            ))}
            <div className="hero-pill" style={{ right: '2%', top: '42%' }}><Icon name="truck" size="sm" style={{ color: 'var(--brand)' }} />Ships from 8 stores</div>
            <div className="hero-pill" style={{ left: '0', top: '48%' }}><span className="stars"><Icon name="star" filled /></span>4.8 · 12k reviews</div>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap perks">
          {[['truck', 'Free shipping', `On orders over ${money(config.freeShippingThreshold)}`], ['refresh', '30-day returns', 'Easy returns with any seller'], ['shield', 'Buyer guarantee', 'Get what you ordered or your money back'], ['headset', '24/7 support', 'Real people, any time']].map(([i, t, s]) => (
            <div key={t} className="perk"><span className="ic"><Icon name={i} /></span><div><b>{t}</b><span>{s}</span></div></div>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 16 }}>
        <div className="wrap">
          <SectionHead title="Shop by category" sub="From headphones to houseplants" href={url.shop()} linkText="All products" />
          <div className="cat-grid">
            {categories.map(c => (
              <Link key={c.slug} href={url.category(c.slug)} className="cat-tile">
                <span className="cat-ic" style={{ background: c.tint, color: c.color }}><Icon name={c.icon} size="lg" /></span>
                <b>{c.name}</b><span>{countIn(c.slug)} products</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {deals.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="deal-band">
              <div>
                <span className="badge sale" style={{ marginBottom: 14 }}><Icon name="zap" size="sm" />Flash deals</span>
                <h2>Prices this low won’t last.</h2>
                <p className="muted">Limited stock from top sellers. New deals drop every day at midnight.</p>
                {dealEnd && <><p className="small" style={{ marginBottom: 8 }}>Next deal ends in</p><Countdown to={dealEnd} /></>}
                <Link href={url.deals()} className="btn accent" style={{ marginTop: 22 }}>See all deals<Icon name="arrowRight" size="sm" /></Link>
              </div>
              <div className="scroller" style={{ color: 'var(--ink)' }}>{deals.map(p => <ProductCard key={p.id} product={p} deal />)}</div>
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap promo-grid">
          {[
            { p: demoProducts[16], bg: '#fff0dc', fg: '#6b3200', t: 'Run further this season', s: 'Up to 20% off running shoes', h: url.category('footwear') },
            { p: demoProducts[27], bg: '#fbe3f5', fg: '#4d0a3d', t: 'Clean beauty, short lists', s: 'New from Lumen Beauty', h: url.vendor('lumen-beauty') },
            { p: demoProducts[21], bg: '#dff4fa', fg: '#04394a', t: 'Calm corners at home', s: 'Lighting & furniture edit', h: url.category('home-living') },
          ].map(x => (
            <Link key={x.t} href={x.h} className="promo" style={{ background: x.bg, color: x.fg }}>
              <div><span className="small" style={{ fontWeight: 700 }}>{x.s}</span><h3 style={{ color: x.fg, marginTop: 8 }}>{x.t}</h3></div>
              <span className="btn sm dark" style={{ alignSelf: 'flex-start', position: 'relative', zIndex: 1 }}>Shop now</span>
              <ProductArt product={x.p} label={false} style={{ background: 'transparent' }} />
            </Link>
          ))}
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <div className="sec-h"><div><h2>Trending now</h2><p>What shoppers are buying this week</p></div><Link href={url.shop({ sort: tab === 'new' ? 'newest' : tab === 'top' ? 'rating' : 'popular' })} className="link">View all →</Link></div>
          <div style={{ marginBottom: 20 }}><Tabs tabs={[['best', 'Best sellers'], ['new', 'New arrivals'], ['top', 'Top rated']]} value={tab} onChange={setTab} /></div>
          <div className="p-grid cols-5">{lists[tab].map(p => <ProductCard key={p.id} product={p} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="Top stores" sub="Hand-checked sellers with excellent ratings" href={url.vendors()} linkText="All stores" />
          <div className="v-grid">{vendors.slice(0, 4).map(v => <VendorCard key={v.id} vendor={v} />)}</div>
        </div>
      </section>

      {recent.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <SectionHead title="Recently viewed" />
            <div className="p-grid cols-5">{recent.map(p => <ProductCard key={p.id} product={p} />)}</div>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="deal-band" style={{ background: 'var(--brand)', gridTemplateColumns: 'minmax(0,1fr) auto' }}>
            <div>
              <h2 style={{ color: '#fff' }}>Sell to shoppers everywhere.</h2>
              <p style={{ color: '#dbe4ff', maxWidth: 560, margin: 0 }}>Open your ShopSphere store in minutes. Simple listing tools, fast payouts and a {Math.round(config.commissionRate * 100)}% commission only when you sell.</p>
            </div>
            <Link href={url.sell()} className="btn lg dark">Become a seller<Icon name="arrowRight" size="sm" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
Home.layout = page => <StoreLayout>{page}</StoreLayout>;
