import { Link } from '@inertiajs/react';
import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { Confirm, Empty, Modal, Input } from '@/Components/ShopSphere/ui';
import { Tracker, OrderItems, OrderAddress, OrderHeader } from '@/Components/ShopSphere/OrderView';
import { vendorOrders } from '@/ShopSphere/data/ops';
import { url } from '@/ShopSphere/lib/routes';
import { useVersion } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { updateOrderStatus, toast } from '@/ShopSphere/lib/actions';
import { money } from '@/ShopSphere/lib/format';
import { NEXT } from './Orders';

export default function VendorOrderDetail({ number, order: given, role = 'vendor' }) {
  useVersion();
  const user = useUser();
  const o = given || vendorOrders(user?.vendorId || 1).find(x => x.number === number);
  const [cancel, setCancel] = useState(false);
  const [ship, setShip] = useState(false);
  const [tracking, setTracking] = useState('');
  if (!o) return <DashboardLayout role={role} title="Order not found"><Empty icon="box" title="This order doesn’t include your products" action={<Link href={url.vendorOrders()} className="btn">Back to orders</Link>} /></DashboardLayout>;
  const next = NEXT[o.status];
  const go = () => (next[0] === 'shipped' ? setShip(true) : updateOrderStatus(o.number, next[0]));
  return (
    <DashboardLayout role={role} title="Order details" sub={<Link href={url.vendorOrders()} className="link small">← Orders</Link>}
      actions={<>
        {['pending', 'processing'].includes(o.status) && <button className="btn ghost" onClick={() => setCancel(true)}>Cancel order</button>}
        <button className="btn ghost" onClick={() => { navigator.clipboard?.writeText(`${o.customer.name}\n${o.address.line1}\n${o.address.city}, ${o.address.state} ${o.address.zip}\n${o.address.country}`).then(() => toast('Shipping label address copied'), () => toast('Copy failed', { type: 'err' })); }}><Icon name="copy" size="sm" />Copy address</button>
        {next && <button className="btn" onClick={go}><Icon name={next[0] === 'shipped' ? 'truck' : 'check'} size="sm" />{next[1]}</button>}
      </>}>
      <div className="card"><OrderHeader order={o} /><Tracker order={o} /></div>
      <div className="two-col">
        <div><OrderItems order={o} linkProducts={false} /></div>
        <div className="stack">
          <div className="card">
            <h3>Your earnings</h3>
            <div className="kv"><span>Items subtotal</span><span>{money(o.subtotal)}</span></div>
            <div className="kv"><span>Marketplace commission</span><span>−{money(o.commission)}</span></div>
            <div className="kv total"><span>Net payout</span><span>{money(o.subtotal - o.commission)}</span></div>
          </div>
          <OrderAddress order={o} />
        </div>
      </div>
      <Confirm open={cancel} onClose={() => setCancel(false)} danger title="Cancel this order?" body="The customer will be refunded and notified by email." confirmLabel="Cancel order" onConfirm={() => updateOrderStatus(o.number, 'cancelled')} />
      <Modal open={ship} onClose={() => setShip(false)} size="sm" label="Mark as shipped">
        <form style={{ padding: 28 }} onSubmit={e => { e.preventDefault(); updateOrderStatus(o.number, 'shipped', tracking ? { tracking } : {}); setShip(false); }}>
          <h3>Mark as shipped</h3>
          <p className="muted small">Add the carrier tracking number so the customer can follow the parcel.</p>
          <Input label="Tracking number" value={tracking} onChange={e => setTracking(e.target.value)} placeholder="1Z999AA10123456784" />
          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20 }}><button type="button" className="btn ghost" onClick={() => setShip(false)}>Cancel</button><button className="btn"><Icon name="truck" size="sm" />Confirm shipment</button></div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
