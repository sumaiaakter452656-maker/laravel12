import { orders } from '@/ShopSphere/data/ops';
// Orders that belong to the signed-in customer (demo). In server mode pass `orders` as a prop.
export const myOrders = user => (user ? orders.filter(o => o.customer.id === user.id || o.customer.email === user.email) : []);
