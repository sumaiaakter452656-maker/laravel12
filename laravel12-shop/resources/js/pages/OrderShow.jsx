import { Link, router } from "@inertiajs/react";
import ShopLayout from "../layouts/ShopLayout";
export default function OrderShow({ order, canPay, deliveryTime }) {
    return (
        <ShopLayout title={`Order #${order.id}`}>
            <h1 className="h3">Order #{order.id}</h1>
            <p>
                Status:{" "}
                <strong className="text-capitalize">{order.status}</strong>
                <br />
                Payment:{" "}
                {order.payment_method === "online"
                    ? "Online"
                    : "Cash on delivery"}
                , <strong>{order.payment_status}</strong>
                <br />
                Deliver to: {order.name}, {order.phone}, {order.address},{" "}
                {order.city} {order.postcode}
            </p>
            {canPay && (
                <button
                    className="btn btn-success mb-3"
                    onClick={() => router.post(`/my-orders/${order.id}/pay`)}
                >
                    Pay now
                </button>
            )}
            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {order.items.map((item) => (
                        <tr key={item.id}>
                            <td>{item.product_name}</td>
                            <td>৳{item.price}</td>
                            <td>{item.quantity}</td>
                            <td>৳{(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>
                Subtotal: ৳{order.subtotal}
                <br />
                {order.coupon_code && (
                    <>
                        Discount ({order.coupon_code}): -৳{order.discount}
                        <br />
                    </>
                )}
                Shipping ({order.shipping_name}): ৳{order.shipping_charge}
                <br />
                {deliveryTime && (
                    <>
                        Delivery time: {deliveryTime}
                        <br />
                    </>
                )}
                <strong className="fs-5">Total: ৳{order.total}</strong>
            </p>
            <Link href="/my-orders">Back to my orders</Link>
        </ShopLayout>
    );
}
