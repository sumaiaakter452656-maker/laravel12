import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import Icon from '@/Components/ShopSphere/Icon';
import DataTable from '@/Components/ShopSphere/DataTable';
import { BarChart } from '@/Components/ShopSphere/Charts';
import { StatCard, Status, Modal, Input } from '@/Components/ShopSphere/ui';
import { vendorById } from '@/ShopSphere/data/catalog';
import { payouts as allPayouts, monthlySeries } from '@/ShopSphere/data/ops';
import { useVersion, bump } from '@/ShopSphere/lib/store';
import { useUser } from '@/ShopSphere/lib/auth';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { money, date, compact } from '@/ShopSphere/lib/format';

export default function Earnings() {
  useVersion();
  const user = useUser();
  const vid = user?.vendorId || 1;
  const v = vendorById(vid);
  const rows = allPayouts.filter(p => p.vendorId === vid);
  const series = monthlySeries(o => o.items.some(i => i.vendorId === vid)).map(d => ({ ...d, value: Math.round(d.value * v.sales / 600000 * (1 - v.commission)) }));
  const available = Math.round(series[series.length - 1].value * 0.62);
  const pending = rows.filter(r => r.status !== 'completed').reduce((s, r) => s + r.amount, 0);
  const paid = rows.filter(r => r.status === 'completed').reduce((s, r) => s + r.amount, 0);
  const [open, setOpen] = useState(false);
  const [amt, setAmt] = useState(available);
  const request = e => {
    e.preventDefault();
    const n = Number(amt);
    if (!(n >= 50) || n > available) return toast(`Enter between ${money(50)} and ${money(available)}`, { type: 'err' });
    submit('/vendor/payouts', { amount: n }, () => {
      allPayouts.unshift({ id: `PO-${vid}${String(Date.now()).slice(-4)}`, vendorId: vid, vendor: v.name, amount: n, date: new Date().toISOString(), status: 'pending', method: vid % 2 ? 'Bank transfer' : 'PayPal' });
      bump(); setOpen(false); toast('Payout requested — it will arrive in 2–3 business days');
    });
  };
  return (
    <DashboardLayout role="vendor" title="Earnings & payouts" actions={<button className="btn" onClick={() => setOpen(true)}><Icon name="wallet" size="sm" />Request payout</button>}>
      <div className="stats">
        <StatCard label="Available to withdraw" value={money(available)} icon="wallet" tone="ok" />
        <StatCard label="Pending payouts" value={money(pending)} icon="clock" tone="warn" />
        <StatCard label="Paid out (last 3 months)" value={money(paid)} icon="check" />
        <StatCard label="Commission rate" value={`${Math.round(v.commission * 100)}%`} icon="percent" tone="info" />
      </div>
      <div className="card"><div className="card-h"><h3>Net earnings by month</h3><span className="muted small">After commission</span></div><BarChart data={series} format={x => '$' + compact(x)} /></div>
      <div><h3>Payout history</h3>
        <DataTable rows={rows} searchKeys={['id', 'method']} filters={[['completed', 'Completed'], ['pending', 'Pending'], ['scheduled', 'Scheduled']]}
          columns={[
            { key: 'id', label: 'Payout' },
            { key: 'date', label: 'Date', render: r => date(r.date), csv: r => date(r.date) },
            { key: 'method', label: 'Method' },
            { key: 'status', label: 'Status', render: r => <Status value={r.status} /> },
            { key: 'amount', label: 'Amount', num: true, render: r => money(r.amount) },
          ]} />
      </div>
      <Modal open={open} onClose={() => setOpen(false)} size="sm" label="Request payout">
        <form style={{ padding: 28 }} onSubmit={request}>
          <h3>Request a payout</h3>
          <p className="muted small">Available balance: <b>{money(available)}</b>. Minimum payout {money(50)}.</p>
          <Input label="Amount" type="number" min="50" max={available} value={amt} onChange={e => setAmt(e.target.value)} />
          <p className="small" style={{ marginTop: 12 }}>Paid to: <b>{vid % 2 ? 'Bank account ending 4821' : 'PayPal (store email)'}</b></p>
          <div className="row" style={{ justifyContent: 'flex-end', marginTop: 20 }}><button type="button" className="btn ghost" onClick={() => setOpen(false)}>Cancel</button><button className="btn">Request payout</button></div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}
