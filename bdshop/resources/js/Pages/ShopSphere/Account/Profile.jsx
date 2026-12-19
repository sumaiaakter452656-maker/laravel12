import { useState } from 'react';
import DashboardLayout from '@/Layouts/ShopSphere/DashboardLayout';
import { Input, Switch, Confirm, Avatar } from '@/Components/ShopSphere/ui';
import { useUser } from '@/ShopSphere/lib/auth';
import { updateProfile, submit, toast, logout } from '@/ShopSphere/lib/actions';

export default function Profile() {
  const user = useUser();
  const [f, setF] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '' });
  const [pw, setPw] = useState({ current: '', password: '', confirm: '' });
  const [pwErr, setPwErr] = useState({});
  const [prefs, setPrefs] = useState({ orders: true, deals: true, follows: false, sms: false });
  const [del, setDel] = useState(false);
  const savePw = e => {
    e.preventDefault();
    const er = {};
    if (!pw.current) er.current = 'Enter your current password';
    if (pw.password.length < 8) er.password = 'At least 8 characters';
    if (pw.password !== pw.confirm) er.confirm = 'Passwords don’t match';
    setPwErr(er);
    if (Object.keys(er).length) return;
    submit('/user/password', pw, () => { setPw({ current: '', password: '', confirm: '' }); toast('Password updated'); });
  };
  return (
    <DashboardLayout role="customer" title="Profile & security">
      <div className="dgrid" style={{ gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)' }}>
        <form className="card" onSubmit={e => { e.preventDefault(); if (!f.name.trim()) return toast('Name is required', { type: 'err' }); submit('/user/profile', f, () => updateProfile(f)); }}>
          <div className="row" style={{ marginBottom: 18 }}><Avatar name={f.name || '?'} size={56} /><div><h3 style={{ margin: 0 }}>Personal details</h3><span className="muted small">Shown on your orders and reviews</span></div></div>
          <div className="stack">
            <Input label="Full name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} autoComplete="name" />
            <Input label="Email" type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} autoComplete="email" />
            <Input label="Phone" type="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} autoComplete="tel" />
            <button className="btn" style={{ justifySelf: 'start' }}>Save changes</button>
          </div>
        </form>
        <form className="card" onSubmit={savePw} noValidate>
          <h3>Change password</h3>
          <div className="stack">
            <Input label="Current password" type="password" autoComplete="current-password" value={pw.current} onChange={e => setPw({ ...pw, current: e.target.value })} error={pwErr.current} />
            <Input label="New password" type="password" autoComplete="new-password" value={pw.password} onChange={e => setPw({ ...pw, password: e.target.value })} error={pwErr.password} />
            <Input label="Confirm new password" type="password" autoComplete="new-password" value={pw.confirm} onChange={e => setPw({ ...pw, confirm: e.target.value })} error={pwErr.confirm} />
            <button className="btn" style={{ justifySelf: 'start' }}>Update password</button>
          </div>
        </form>
        <div className="card">
          <h3>Notifications</h3>
          <div className="stack">
            <Switch checked={prefs.orders} onChange={v => setPrefs({ ...prefs, orders: v })} label="Order and delivery updates" />
            <Switch checked={prefs.deals} onChange={v => setPrefs({ ...prefs, deals: v })} label="Weekly deals newsletter" />
            <Switch checked={prefs.follows} onChange={v => setPrefs({ ...prefs, follows: v })} label="New products from stores I follow" />
            <Switch checked={prefs.sms} onChange={v => setPrefs({ ...prefs, sms: v })} label="SMS delivery alerts" />
            <button className="btn ghost" style={{ justifySelf: 'start' }} onClick={() => submit('/user/notifications', prefs, () => toast('Preferences saved'))}>Save preferences</button>
          </div>
        </div>
        <div className="card" style={{ borderColor: 'var(--bad-soft)' }}>
          <h3>Delete account</h3>
          <p className="muted small">Permanently remove your account, saved addresses and wishlist. Order records are kept as required by law.</p>
          <button className="btn danger" onClick={() => setDel(true)}>Delete my account</button>
        </div>
      </div>
      <Confirm open={del} onClose={() => setDel(false)} danger title="Delete your account?" body="This can’t be undone. You’ll be signed out immediately." confirmLabel="Delete account" onConfirm={() => submit('/user', {}, () => logout())} />
    </DashboardLayout>
  );
}
