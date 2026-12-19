import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { PageHead } from '@/Components/ShopSphere/ui';
import { Tracker, OrderItems, OrderHeader } from '@/Components/ShopSphere/OrderView';
import { orders } from '@/ShopSphere/data/ops';
import { parseQuery } from '@/ShopSphere/lib/routes';
import { submit } from '@/ShopSphere/lib/actions';

export default function TrackOrder({ order: given }) {
  const { url: cur } = usePage();
  const [num, setNum] = useState(parseQuery(cur).order || '');
  const [email, setEmail] = useState('');
  const [found, setFound] = useState(() => given || (parseQuery(cur).order ? orders.find(o => o.number === parseQuery(cur).order) : null));
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const go = e => {
    e.preventDefault();
    setErr(''); setBusy(true);
    submit('/track-order', { order: num, email }, () => {
      setBusy(false);
      const o = orders.find(x => x.number.toLowerCase() === num.trim().toLowerCase());
      if (!o) { setFound(null); setErr('We couldn’t find an order with that number. It looks like SS-240140.'); return; }
      if (email && o.customer.email.toLowerCase() !== email.trim().toLowerCase()) { setFound(null); setErr('That email doesn’t match this order.'); return; }
      setFound(o);
    });
  };
  return (
    <>
      <Title>Track your order</Title>
      <PageHead title="Track your order" sub="Enter your order number and the email used at checkout" crumbs={[{ label: 'Track order' }]} />
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <form className="card" onSubmit={go} style={{ maxWidth: 720 }}>
          <div className="grid-2">
            <label className="field"><span>Order number</span><input className="input" value={num} onChange={e => setNum(e.target.value)} placeholder="SS-240140" required /></label>
            <label className="field"><span>Email (optional in demo)</span><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
          </div>
          {err && <p className="err-text" style={{ marginTop: 10 }}>{err}</p>}
          <button className="btn" style={{ marginTop: 16 }} disabled={busy}><Icon name="search" size="sm" />{busy ? 'Looking up…' : 'Track order'}</button>
          <p className="muted small" style={{ margin: '10px 0 0' }}>Demo: try order <b>SS-240140</b>.</p>
        </form>
        {found && <div className="stack" style={{ marginTop: 28, gap: 18 }}>
          <div className="card"><OrderHeader order={found} /><Tracker order={found} />{found.tracking && <p className="small muted" style={{ margin: 0 }}>Carrier tracking number: <b>{found.tracking}</b></p>}</div>
          <OrderItems order={found} />
        </div>}
      </div>
    </>
  );
}
TrackOrder.layout = page => <StoreLayout>{page}</StoreLayout>;
