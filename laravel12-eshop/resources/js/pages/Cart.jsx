import { Link, router, useForm, usePage } from "@inertiajs/react";
import ShopLayout from "../layouts/ShopLayout";
export default function Cart({ cart }) {
    const { auth } = usePage().props;
    // Only customers can check out. Guests can too: they log in first.
    const canCheckout = !auth.user || auth.user.role === "customer";
    const coupon = useForm({ code: "" });
    const change = (id, quantity) =>
        router.patch(`/cart/${id}`, { quantity }, { preserveScroll: true });
    const applyCoupon = (e) => {
        e.preventDefault();
        coupon.post("/coupon", {
            preserveScroll: true,
            onSuccess: () => coupon.reset(),
        });
    };
    if (cart.items.length === 0) {
        return (
            <ShopLayout title="Cart">
                <p>
                    Your cart is empty. <Link href="/">See products</Link>
                </p>
            </ShopLayout>
        );
    }
    return (
        <ShopLayout title="Cart">
            <h1 className="h3 mb-3">Cart</h1>
            <table className="table align-middle">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {cart.items.map(({ product, quantity, subtotal }) => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>৳{product.price}</td>
                            <td className="text-nowrap">
                                <button
                                    className="btn btn-sm btn-outline-secondary"
                                    aria-label="Decrease"
                                    disabled={quantity <= 1}
                                    onClick={() =>
                                        change(product.id, quantity - 1)
                                    }
                                >
                                    -
                                </button>

                                <span className="mx-2">{quantity}</span>
                                <button
                                    className="btn btn-sm btn-outline-secondary"
                                    aria-label="Increase"
                                    onClick={() =>
                                        change(product.id, quantity + 1)
                                    }
                                >
                                    +
                                </button>
                            </td>
                            <td>৳{subtotal.toFixed(2)}</td>
                            <td className="text-end">
                                <button
                                    className="btn btn-sm btn-outline-danger"
                                    onClick={() =>
                                        router.delete(`/cart/${product.id}`)
                                    }
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="row">
                <div className="col-md-6 mb-3">
                    {cart.coupon ? (
                        <p>
                            Coupon <strong>{cart.coupon}</strong> applied.{" "}
                            <button
                                className="btn btn-sm btn-link"
                                onClick={() => router.delete("/coupon")}
                            >
                                Remove
                            </button>
                        </p>
                    ) : (
                        <form onSubmit={applyCoupon}>
                            <div className="input-group">
                                <input
                                    className="form-control"
                                    placeholder="Coupon code"
                                    aria-label="Coupon code"
                                    value={coupon.data.code}
                                    onChange={(e) =>
                                        coupon.setData(
                                            "code",

                                            e.target.value,
                                        )
                                    }
                                />

                                <button
                                    className="btn btn-outline-primary"
                                    disabled={coupon.processing}
                                >
                                    Apply
                                </button>
                            </div>
                            {coupon.errors.code && (
                                <div className="text-danger">
                                    {coupon.errors.code}
                                </div>
                            )}
                        </form>
                    )}
                </div>
                <div className="col-md-6 text-end">
                    <div>Subtotal: ৳{cart.subtotal.toFixed(2)}</div>
                    {cart.discount > 0 && (
                        <div className="text-success">
                            Discount: -৳
                            {cart.discount.toFixed(2)}
                        </div>
                    )}
                    <div className="fs-5 mb-3">
                        Total before shipping:{" "}
                        <strong>
                            ৳{(cart.subtotal - cart.discount).toFixed(2)}
                        </strong>
                    </div>
                    {canCheckout ? (
                        // Normal <a>: a guest is sent to the Blade login page, then back here
                        <a className="btn btn-success" href="/checkout">
                            Checkout
                        </a>
                    ) : (
                        <div className="alert alert-warning mb-0">
                            You are logged in as <strong>{auth.user.role}</strong>. Only
                            customers can check out. Log out and log in with a customer
                            account to place an order.
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
