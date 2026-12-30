import { Link } from "@inertiajs/react";
import ShopLayout from "../layouts/ShopLayout";
export default function MyOrders({ orders }) {
    return (
        <ShopLayout title="My orders">
            <h1 className="h3 mb-3">My orders</h1>
            {orders.length === 0 && <p>You have no orders yet.</p>}
            {orders.length > 0 && (
                <table className="table">
                    <thead>
                        <tr>
                            <th>No.</th>
                            <th>Date</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.id}>
                                <td>
                                    <Link href={`/my-orders/${order.id}`}>
                                        #{order.id}
                                    </Link>
                                </td>
                                <td>
                                    {new Date(
                                        order.created_at,
                                    ).toLocaleDateString()}
                                </td>
                                <td>{order.items_count}</td>
                                <td>৳{order.total}</td>
                                <td className="text-capitalize">
                                    {order.status}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </ShopLayout>
    );
}
