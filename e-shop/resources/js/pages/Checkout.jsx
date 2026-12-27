import { useForm, usePage } from '@inertiajs/react';
import ShopLayout from '../layouts/ShopLayout';
const FIELDS = [
['name', 'Name'],
['phone', 'Phone'],
['address', 'Delivery address'],
['city', 'City'],
['postcode', 'Postcode'],
];
export default function Checkout({ cart, shippingMethods }) {
const { auth } = usePage().props;
const { data, setData, post, processing, errors } = useForm({
name: auth.user.name,
phone: '',
address: '',
city: '',
postcode: '',
shipping_method_id: shippingMethods[0]?.id ?? '',



payment_method: 'cod',
});
// Only for display. The server works out the real total again.
const shipping = shippingMethods.find((m) => m.id === data.shipping_method_id);
const total = cart.subtotal - cart.discount + Number(shipping?.charge ?? 0);
const submit = (e) => {
e.preventDefault();
post('/checkout');
};
return (
<ShopLayout title="Checkout">
<h1 className="h3 mb-3">Checkout</h1>
{errors.cart && <div className="alert alert-danger">{errors.cart}</div>}
<form className="row g-4" onSubmit={submit}>
<div className="col-md-7">
{FIELDS.map(([field, label]) => (
<div className="mb-3" key={field}>
<label className="form-label" htmlFor={field}>{label}</label>
<input className="form-control" id={field} value={data[field]}
onChange={(e) => setData(field, e.target.value)} />
{errors[field] && <div className="text-danger">{errors[field]}</div>}
</div>
))}
<h2 className="h6">Shipping method</h2>
{shippingMethods.map((method) => (
<label className="d-block mb-1" key={method.id}>
<input type="radio" name="shipping" className="me-2"
checked={data.shipping_method_id === method.id}
onChange={() => setData('shipping_method_id', method.id)} />
{method.name}: ৳{method.charge}
</label>
))}
{errors.shipping_method_id && <div className="text-danger">{errors.shipping_method_id}

</div>}
<h2 className="h6 mt-3">Payment</h2>
{[['cod', 'Cash on delivery'], ['online', 'Pay online (card, bKash, Nagad,

bank)']].map(([value, label]) => (

<label className="d-block mb-1" key={value}>
<input type="radio" name="payment" className="me-2"
checked={data.payment_method === value}
onChange={() => setData('payment_method', value)} />
{label}
</label>
))}
</div>
<div className="col-md-5">
<ul className="list-group mb-3">
{cart.items.map(({ product, quantity, subtotal }) => (
<li className="list-group-item d-flex justify-content-between" key={product.id}>
<span>{product.name} × {quantity}</span>
<span>৳{subtotal.toFixed(2)}</span>
</li>
))}
{cart.discount > 0 && (
<li className="list-group-item d-flex justify-content-between text-success">


<span>Coupon {cart.coupon}</span><span>-৳{cart.discount.toFixed(2)}</span>
</li>
)}
<li className="list-group-item d-flex justify-content-between">
<span>Shipping</span><span>৳{Number(shipping?.charge ?? 0).toFixed(2)}</span>
</li>
<li className="list-group-item d-flex justify-content-between fw-bold">
<span>Total</span><span>৳{total.toFixed(2)}</span>
</li>
</ul>
<button className="btn btn-success w-100" disabled={processing}>
{data.payment_method === 'online' ? 'Place order and pay' : 'Place order'}
</button>
</div>
</form>
</ShopLayout>
);
}