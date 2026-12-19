import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import DataTable from '@/Components/ShopSphere/DataTable';
import { Status, StatCard } from '@/Components/ShopSphere/ui';
import { payouts } from '@/ShopSphere/data/ops';
import { useVersion, bump } from '@/ShopSphere/lib/store';
import { submit, toast } from '@/ShopSphere/lib/actions';
import { money, date } from '@/ShopSphere/lib/format';

export default function AdminPayouts() {
  useVersion();
  const set = (ids, status) => submit('/admin/payouts', { ids, status }, () => { payouts.filter(p => ids.includes(p.id)).forEach(p => { p.status = status; }); bump(); toast(`${ids.length} payout${ids.length > 1 ? 's' : ''} ${status}`); });
  const sum = st => payouts.filter(p => p.status === st).reduce((s, p) => s + p.amount, 0);
  return (
    <DashboardLayout role="admin" title="Vendor payouts">
      <div className="stats">
        <StatCard label="Awaiting approval" value={money(sum('pending'))} icon="clock" tone="warn" />
        <StatCard label="Scheduled" value={money(sum('scheduled'))} icon="refresh" tone="info" />
        <StatCard label="Paid (90 days)" value={money(sum('completed'))} icon="check" tone="ok" />
        <StatCard label="Payout requests" value={payouts.length} icon="wallet" />
      </div>
      <DataTable rows={payouts} searchKeys={['id', 'vendor', 'method']} filters={[['pending', 'Pending'], ['scheduled', 'Scheduled'], ['completed', 'Completed'], ['failed', 'Failed']]}
        bulk={[['Approve & schedule', ids => set(ids, 'scheduled')], ['Mark paid', ids => set(ids, 'completed')]]}
        columns={[
          { key: 'id', label: 'Payout' },
          { key: 'vendor', label: 'Vendor' },
          { key: 'date', label: 'Requested', render: r => date(r.date), csv: r => date(r.date) },
          { key: 'method', label: 'Method' },
          { key: 'amount', label: 'Amount', num: true, render: r => money(r.amount) },
          { key: 'status', label: 'Status', render: r => <Status value={r.status} /> },
          { key: 'act', label: '', sort: false, csv: false, render: r => r.status === 'pending' ? <button className="btn sm" onClick={() => set([r.id], 'scheduled')}>Approve</button> : r.status === 'scheduled' ? <button className="btn ghost sm" onClick={() => set([r.id], 'completed')}>Mark paid</button> : null },
        ]} />
    </DashboardLayout>
  );
}
