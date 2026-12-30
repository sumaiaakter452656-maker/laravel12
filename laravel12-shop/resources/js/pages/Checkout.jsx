import { useForm, usePage } from "@inertiajs/react";
import ShopLayout from "../layouts/ShopLayout";
const FIELDS = [
    ["name", "Name"],
    ["phone", "Phone"],
    ["address", "Delivery address"],
    ["city", "City"],
    ["postcode", "Postcode"],
];
export default function Checkout({ cart, shippingMethods, slots }) {
    const { auth } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        name: auth.user.name,
        phone: "",
        address: "",
        city: "",
        postcode: "",
        shipping_method_id: shippingMethods[0]?.id ?? "",

        payment_method: "cod",
        delivery_slot_id: "",
    });
    // Only for display. The server works out the real total again.
    const shipping = shippingMethods.find(
        (m) => m.id === data.shipping_method_id,
    );
    const total = cart.subtotal - cart.discount + Number(shipping?.charge ?? 0);
    // Group the slots by day: { "Tue 5 Jan": [slot, slot], "Wed 6 Jan": [...] }
    const days = slots.reduce((groups, slot) => {
        (groups[slot.day] ??= []).push(slot);
        return groups;
    }, {});
    const submit = (e) => {
        e.preventDefault();
        post("/checkout");
    };
    return (
        <ShopLayout title="Checkout">
            <h1 className="h3 mb-3">Checkout</h1>
            {errors.cart && (
                <div className="alert alert-danger">{errors.cart}</div>
            )}
            <form className="row g-4" onSubmit={submit}>
                <div className="col-md-7">
                    {FIELDS.map(([field, label]) => (
                        <div className="mb-3" key={field}>
                            <label className="form-label" htmlFor={field}>
                                {label}
                            </label>
                            <input
                                className="form-control"
                                id={field}
                                value={data[field]}
                                onChange={(e) => setData(field, e.target.value)}
                            />
                            {errors[field] && (
                                <div className="text-danger">
                                    {errors[field]}
                                </div>
                            )}
                        </div>
                    ))}
                    <h2 className="h6">Shipping method</h2>
                    {shippingMethods.map((method) => (
                        <label className="d-block mb-1" key={method.id}>
                            <input
                                type="radio"
                                name="shipping"
                                className="me-2"
                                checked={data.shipping_method_id === method.id}
                                onChange={() =>
                                    setData("shipping_method_id", method.id)
                                }
                            />
                            {method.name}: ৳{method.charge}
                        </label>
                    ))}
                    {errors.shipping_method_id && (
                        <div className="text-danger">
                            {errors.shipping_method_id}
                        </div>
                    )}
                    <h2 className="h6 mt-3">Delivery time</h2>
                    {slots.length === 0 && (
                        <div className="alert alert-warning">
                            No delivery times are open. Please try later.
                        </div>
                    )}
                    {Object.entries(days).map(([day, daySlots]) => (
                        <div
                            className="d-flex align-items-center gap-2 mb-2"
                            key={day}
                        >
                            <span
                                className="small text-secondary"
                                style={{ width: 90 }}
                            >
                                {day}
                            </span>
                            {daySlots.map((slot) => (
                                <button
                                    type="button"
                                    key={slot.id}
                                    className={
                                        data.delivery_slot_id === slot.id
                                            ? "btn btn-sm btn-primary"
                                            : "btn btn-sm btn-outline-primary"
                                    }
                                    disabled={slot.left <= 0}
                                    onClick={() =>
                                        setData("delivery_slot_id", slot.id)
                                    }
                                >
                                    {slot.time}
                                    <br />
                                    <small>
                                        {slot.left > 0
                                            ? `${slot.left} left`
                                            : "Full"}
                                    </small>
                                </button>
                            ))}
                        </div>
                    ))}
                    {errors.delivery_slot_id && (
                        <div className="text-danger">
                            {errors.delivery_slot_id}
                        </div>
                    )}
                    <h2 className="h6 mt-3">Payment</h2>
                    {[
                        ["cod", "Cash on delivery"],
                        ["online", "Pay online (card, bKash, Nagad, bank)"],
                    ].map(([value, label]) => (
                        <label className="d-block mb-1" key={value}>
                            <input
                                type="radio"
                                name="payment"
                                className="me-2"
                                checked={data.payment_method === value}
                                onChange={() =>
                                    setData("payment_method", value)
                                }
                            />
                            {label}
                        </label>
                    ))}
                </div>
                <div className="col-md-5">
                    <ul className="list-group mb-3">
                        {cart.items.map(({ product, quantity, subtotal }) => (
                            <li
                                className="list-group-item d-flex justify-content-between"
                                key={product.id}
                            >
                                <span>
                                    {product.name} × {quantity}
                                </span>
                                <span>৳{subtotal.toFixed(2)}</span>
                            </li>
                        ))}
                        {cart.discount > 0 && (
                            <li className="list-group-item d-flex justify-content-between text-success">
                                <span>Coupon {cart.coupon}</span>
                                <span>-৳{cart.discount.toFixed(2)}</span>
                            </li>
                        )}
                        <li className="list-group-item d-flex justify-content-between">
                            <span>Shipping</span>
                            <span>
                                ৳{Number(shipping?.charge ?? 0).toFixed(2)}
                            </span>
                        </li>
                        <li className="list-group-item d-flex justify-content-between fw-bold">
                            <span>Total</span>
                            <span>৳{total.toFixed(2)}</span>
                        </li>
                    </ul>
                    <button
                        className="btn btn-success w-100"
                        disabled={processing || !slots.length}
                    >
                        {data.payment_method === "online"
                            ? "Place order and pay"
                            : "Place order"}
                    </button>
                </div>
            </form>
        </ShopLayout>
    );
}
