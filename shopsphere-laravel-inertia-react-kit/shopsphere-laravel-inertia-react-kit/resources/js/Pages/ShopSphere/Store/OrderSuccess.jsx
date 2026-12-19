import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Tracker, OrderItems, OrderTotals, OrderAddress } from '@/Components/ShopSphere/OrderView';
import NotFound from './NotFound';
import { orders } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { useUser } from '@/ShopSphere/lib/auth';

export default function OrderSuccess({ number, order: given }) {
  const user = useUser();
  const order = given || orders.find(o => o.number === number);
  if (!order) return <NotFound />;
  return (
    <>
      <Title>Order confirmed</Title>
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <div className="success-hero">
          <div className="tick"><Icon name="check" /></div>
          <h1 style={{ fontSize: 'clamp(28px,4vw,42px)' }}>Thank you, {order.customer.name.split(' ')[0]}!</h1>
          <p className="muted">Order <b style={{ color: 'var(--ink)' }}>{order.number}</b> is confirmed. A receipt is on its way to {order.customer.email}.</p>
          <div className="row" style={{ justifyContent: 'center', marginTop: 16 }}>
            {user ? <Link href={url.order(order.number)} className="btn">View order</Link> : <Link href={url.track(order.number)} className="btn">Track this order</Link>}
            <Link href={url.shop()} className="btn ghost">Continue shopping</Link>
          </div>
        </div>
        <div className="card" style={{ marginBottom: 22 }}><Tracker order={order} /></div>
        <div className="two-col">
          <div><OrderItems order={order} /></div>
          <div className="stack"><OrderTotals order={order} /><OrderAddress order={order} /></div>
        </div>
      </div>
    </>
  );
}
OrderSuccess.layout = page => <StoreLayout>{page}</StoreLayout>;
