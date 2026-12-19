import { useState } from 'react';
import { Link } from '@inertiajs/react';
import StoreLayout, { Title } from '@/Layouts/ShopSphere/StoreLayout';
import Icon from '@/Components/ShopSphere/Icon';
import { PageHead, Input } from '@/Components/ShopSphere/ui';
import { url } from '@/ShopSphere/lib/routes';
import { submit, toast } from '@/ShopSphere/lib/actions';
import config from '@/ShopSphere/config';

export default function Contact() {
  const blank = { name: '', email: '', topic: 'Order issue', order: '', message: '' };
  const [f, setF] = useState(blank);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const set = k => e => setF(x => ({ ...x, [k]: e.target.value }));
  const send = e => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please tell us your name';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email';
    if (f.message.trim().length < 10) er.message = 'Please add a few more details';
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    submit('/contact', f, () => { setBusy(false); setSent(true); setF(blank); toast('Message received — we’ll reply by email'); }, { onError: e2 => { setErrors(e2); setBusy(false); }, onSuccess: () => { setBusy(false); setSent(true); } });
  };
  return (
    <>
      <Title>Contact us</Title>
      <PageHead title="Contact us" sub="We usually reply within a few hours, every day of the week." crumbs={[{ label: 'Contact' }]} />
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <div className="two-col" style={{ gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)' }}>
          <form className="card" onSubmit={send} noValidate>
            {sent && <div className="notice ok" style={{ marginBottom: 16 }}><Icon name="check" size="sm" />Thanks — your message has been sent. A copy of our reply will go to your inbox.</div>}
            <div className="grid-2">
              <Input label="Your name" value={f.name} onChange={set('name')} error={errors.name} autoComplete="name" />
              <Input label="Email" type="email" value={f.email} onChange={set('email')} error={errors.email} autoComplete="email" />
              <label className="field"><span>Topic</span><select className="input" value={f.topic} onChange={set('topic')}>{['Order issue', 'Returns & refunds', 'Payment', 'Selling on ShopSphere', 'Something else'].map(t => <option key={t}>{t}</option>)}</select></label>
              <Input label="Order number (optional)" value={f.order} onChange={set('order')} placeholder="SS-240140" />
            </div>
            <label className="field" style={{ marginTop: 16 }}><span>Message</span><textarea className={`input ${errors.message ? 'err' : ''}`} value={f.message} onChange={set('message')} rows={6} />{errors.message && <small className="err-text">{errors.message}</small>}</label>
            <button className="btn" style={{ marginTop: 16 }} disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
          </form>
          <div className="stack">
            {[['mail', 'Email', config.supportEmail], ['phone', 'Phone', config.supportPhone], ['clock', 'Hours', 'Every day, 8am – 10pm']].map(([i, t, v]) => <div key={t} className="perk"><span className="ic"><Icon name={i} /></span><div><b>{t}</b><span>{v}</span></div></div>)}
            <div className="card flat"><h4>Quick answers</h4><p className="small muted" style={{ margin: 0 }}>Most questions about delivery, returns and payments are answered in our <Link href={url.faq()} className="link">Help centre</Link>. You can also <Link href={url.track()} className="link">track an order</Link> without signing in.</p></div>
          </div>
        </div>
      </div>
    </>
  );
}
Contact.layout = page => <StoreLayout>{page}</StoreLayout>;
