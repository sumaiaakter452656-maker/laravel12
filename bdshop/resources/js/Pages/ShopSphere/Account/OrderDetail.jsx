import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Confirm, Modal, Empty } from '@/Components/ShopSphere/ui';
import { Tracker, OrderItems, OrderTotals, OrderAddress, OrderHeader } from '@/Components/ShopSphere/OrderView';
import { orders } from '@/ShopSphere/data/ops';
import { productById } from '@/ShopSphere/data/catalog';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { updateOrderStatus, addToCart, toast, submit } from '@/ShopSphere/lib/actions';

export default function OrderDetail({ number, order: given }) {
  useVersion();
  const o = given || orders.find(x => x.number === number);
  const [cancel, setCancel] = useState(false);
  const [ret, setRet] = useState(false);
  const [reason, setReason] = useState('Doesn’t fit');
  if (!o) return <DashboardLayout role="customer" title="Order not found"><Empty icon="box" title="We couldn’t find that order" action={<Link href={url.orders()} className="btn">Back to orders</Link>} /></DashboardLayout>;
  const reorder = () => { let n = 0; o.items.forEach(i => { const p = productById(i.productId); if (p && p.stock && !p.sizes.length) { addToCart(p, { qty: i.qty, silent: true }); n++; } }); toast(`${n} item${n === 1 ? '' : 's'} added to your cart`, { action: { label: 'View cart', href: url.cart() } }); };
  return (
    <DashboardLayout role="customer" title="Order details" sub={<Link href={url.orders()} className="link small">← All orders</Link>}
      actions={<>
        {['pending', 'processing'].includes(o.status) && <button className="btn ghost" onClick={() => setCancel(true)}>Cancel order</button>}
        {o.status === 'delivered' && <button className="btn ghost" onClick={() => setRet(true)}><Icon name="refresh" size="sm" />Return items</button>}
        <button className="btn" onClick={reorder}><Icon name="cart" size="sm" />Buy again</button>
      </>}>
      <div className="card"><OrderHeader order={o} /><Tracker order={o} />{o.tracking && <p className="small muted" style={{ margin: 0 }}>Carrier tracking: <b>{o.tracking}</b></p>}</div>
      <div className="two-col">
        <div><OrderItems order={o} /></div>
        <div className="stack"><OrderTotals order={o} /><OrderAddress order={o} /><div className="card flat"><h4>Questions about this order?</h4><Link href={url.contact()} className="link small">Contact support →</Link></div></div>
      </div>
      <Confirm open={cancel} onClose={() => setCancel(false)} danger title="Cancel this order?" body="The sellers will be notified and any payment will be refunded to your original payment method." confirmLabel="Cancel order" onConfirm={() => updateOrderStatus(o.number, 'cancelled')} />
      <Modal open={ret} onClose={() => setRet(false)} size="sm" label="Return items">
        <form style={{ padding: 28 }} onSubmit={e => { e.preventDefault(); submit(`/account/orders/${o.number}/return`, { reason }, () => { setRet(false); toast('Return requested — we’ve emailed you a prepaid label'); }); }}>
          <h3>Return items</h3>
          <p className="muted small">Returns are free within 30 days of delivery.</p>
          <label className="field"><span>Reason</span><select className="input" value={reason} onChange={e => setReason(e.target.value)}>{['Doesn’t fit', 'Changed my mind', 'Arrived damaged', 'Not as described', 'Other'].map(r => <option key={r}>{r}</option>)}</select></label>
          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20 }}><button type="button" className="btn ghost" onClick={() => setRet(false)}>Close</button><button className="btn">Request return</button></div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
