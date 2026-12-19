import { Link } from '@inertiajs/react';
import Icon from './Icon';
import ProductArt from './ProductArt';
import { Status, VendorLogo } from './ui';
import { vendorById, productById } from '@/ShopSphere/data/catalog';
import { ORDER_FLOW } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { money, date, cx } from '@/ShopSphere/lib/format';

const LABELS = { pending: 'Order placed', processing: 'Packed by seller', shipped: 'Shipped', out_for_delivery: 'Out for delivery', delivered: 'Delivered' };
const ICONS = { pending: 'check', processing: 'box', shipped: 'truck', out_for_delivery: 'pin', delivered: 'home' };

export function Tracker({ order }) {
  if (['cancelled', 'refunded'].includes(order.status)) return <div className="notice warn"><Icon name="alert" size="sm" />This order was {order.status}. {order.payment === 'refunded' && 'Your refund has been issued to the original payment method.'}</div>;
  const idx = ORDER_FLOW.indexOf(order.status);
  const d0 = new Date(order.date).getTime();
  return (
    <div className="track">
      {ORDER_FLOW.map((s, i) => (
        <div key={s} className={cx(i < idx && 'done', i === idx && 'now')}>
          <i><Icon name={ICONS[s]} size="sm" /></i>
          <span>{LABELS[s]}<br /><small className="muted">{i <= idx ? date(Math.min(Date.now(), d0 + i * 86400000), { month: 'short', day: 'numeric' }) : i === ORDER_FLOW.length - 1 ? `Est. ${date(d0 + 5 * 86400000, { month: 'short', day: 'numeric' })}` : ''}</small></span>
        </div>
      ))}
    </div>
  );
}

export function OrderItems({ order, linkProducts = true }) {
  const groups = [...new Set(order.items.map(i => i.vendorId))].map(id => ({ vendor: vendorById(id), items: order.items.filter(i => i.vendorId === id) }));
  return groups.map(g => (
    <div key={g.vendor.id} className="vgroup">
      <div className="vgroup-h"><span className="row" style={{ gap: 10 }}><VendorLogo vendor={g.vendor} /><b>{g.vendor.name}</b></span>{order.tracking && <span className="small muted">Tracking {order.tracking}</span>}</div>
      {g.items.map(it => {
        const p = productById(it.productId) || { name: it.name, art: it.art, color: it.color, images: [] };
        return (
          <div key={it.productId} className="citem">
            <span className="art"><ProductArt product={p} label={false} /></span>
            <div>{linkProducts && p.slug ? <Link href={url.product(p.slug)} style={{ fontWeight: 600 }}>{it.name}</Link> : <b>{it.name}</b>}<div className="muted small">{it.variant && `${it.variant} · `}Qty {it.qty} × {money(it.price)}</div></div>
            <b>{money(it.price * it.qty)}</b>
          </div>
        );
      })}
    </div>
  ));
}

export function OrderTotals({ order }) {
  return (
    <div className="card">
      <h3>Payment summary</h3>
      <div className="kv"><span>Subtotal</span><span>{money(order.subtotal)}</span></div>
      {order.shipping !== undefined && <div className="kv"><span>Shipping</span><span>{order.shipping ? money(order.shipping) : 'Free'}</span></div>}
      {order.discount > 0 && <div className="kv" style={{ color: 'var(--ok)' }}><span>Discount</span><span>−{money(order.discount)}</span></div>}
      {order.tax !== undefined && <div className="kv"><span>Tax</span><span>{money(order.tax)}</span></div>}
      <div className="kv total"><span>Total</span><span>{money(order.total)}</span></div>
      <div className="row between small" style={{ marginTop: 10 }}><span className="muted">{order.method}</span><Status value={order.payment} /></div>
    </div>
  );
}

export function OrderAddress({ order }) {
  const a = order.address || {};
  return (
    <div className="card">
      <h3>Delivery</h3>
      <p className="small" style={{ margin: 0 }}><b>{order.customer.name}</b><br />{a.line1}<br />{a.city}{a.state ? `, ${a.state}` : ''} {a.zip}<br />{a.country}<br /><span className="muted">{order.customer.phone} · {order.customer.email}</span></p>
      <hr className="divider" />
      <div className="small"><span className="muted">Method:</span> {order.shippingMethod || 'Standard delivery'}</div>
      {order.notes && <div className="small"><span className="muted">Notes:</span> {order.notes}</div>}
    </div>
  );
}

export function OrderHeader({ order }) {
  return <div className="row between" style={{ marginBottom: 4 }}><div><h2 style={{ margin: 0 }}>Order {order.number}</h2><span className="muted small">Placed {date(order.date, { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })}</span></div><Status value={order.status} /></div>;
}
