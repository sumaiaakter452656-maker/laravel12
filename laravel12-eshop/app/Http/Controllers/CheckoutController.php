<?php
namespace App\Http\Controllers;
use App\Models\Coupon;
use App\Models\DeliverySlot;
use App\Models\Order;
use App\Models\Product;
use App\Models\ShippingMethod;
use App\Support\Cart;
use App\Support\SslCommerz;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
class CheckoutController extends Controller
{
public function create()
{
$cart = Cart::summary();
if ($cart['items']->isEmpty()) {
return redirect()->route('cart.index')->with('error', 'Your cart is empty.');
}
return Inertia::render('Checkout', [
'cart' => $cart,
'shippingMethods' => ShippingMethod::where('is_active', true)->get(),
// Only what the page needs: the day, the time and the places left
'slots' => DeliverySlot::upcoming()->get()->map(fn ($slot) => [
'id' => $slot->id,
'day' => $slot->date->format('D j M'),
'time' => $slot->time,
'left' => $slot->capacity - $slot->active_orders_count,
]),
]);
}
public function store(Request $request)
{
$data = $request->validate([
'name' => 'required|string|max:255',
'phone' => 'required|string|max:20',
'address' => 'required|string|max:255',
'city' => 'required|string|max:50',
'postcode' => 'required|string|max:20',
'shipping_method_id' => ['required', Rule::exists('shipping_methods', 'id')->where('is_active', true)],

'payment_method' => 'required|in:cod,online',
'delivery_slot_id' => [
'required',
// Only a slot from tomorrow on
Rule::exists('delivery_slots', 'id')
->where(fn ($query) => $query->where('date', '>', today())),
],
]);
// Everything inside the transaction is saved together, or not at all.
$order = DB::transaction(fn () => $this->placeOrder($request->user(), $data));
Cart::clear();
if ($order->payment_method === 'online') {
return $this->sendToGateway($order);
}
return redirect()->route('orders.show', $order)
->with('success', 'Thank you! Your order has been placed.');
}
// "Pay now" button on the order page
public function pay(Request $request, Order $order)
{
abort_unless($order->user_id === $request->user()->id, 403);
abort_unless($order->canPayOnline(), 422);
return $this->sendToGateway($order);
}
private function sendToGateway(Order $order)
{

$url = SslCommerz::start($order);
return $url
? Inertia::location($url) // leaves our site, so not a normal redirect
: redirect()->route('orders.show', $order)
->with('error', 'The payment page could not be opened. Please try "Pay now" again.');
}
private function placeOrder($user, array $data): Order
{
$cart = Cart::raw();
// Lock the rows so two customers cannot buy the last item together.
$products = Product::whereIn('id', array_keys($cart))
->orderBy('id')->lockForUpdate()->get();
if ($products->isEmpty()) {
throw ValidationException::withMessages(['cart' => 'Your cart is empty.']);
}
foreach ($products as $product) {
if ($product->stock < $cart[$product->id]) {
throw ValidationException::withMessages([
'cart' => "Only {$product->stock} of {$product->name} left.",
]);
}
}
// The same idea for the delivery time: lock it, then count its orders
$slot = DeliverySlot::lockForUpdate()->findOrFail($data['delivery_slot_id']);
if ($slot->isFull()) {
throw ValidationException::withMessages([
'delivery_slot_id' => 'This delivery time is now full. Please choose another.',
]);
}
// Work out every amount again here. Never accept a total from the browser.
$subtotal = (float) $products->sum(fn ($p) => $p->price * $cart[$p->id]);
$discount = 0;
$coupon = Coupon::where('code', session('coupon'))->lockForUpdate()->first();
if ($coupon) {
if ($problem = $coupon->problem($subtotal)) {
session()->forget('coupon');
throw ValidationException::withMessages(['cart' => $problem]);
}
$discount = $coupon->discountFor($subtotal);
$coupon->increment('used_count');
}
$shipping = ShippingMethod::findOrFail($data['shipping_method_id']);
unset($data['shipping_method_id']);
$order = Order::create($data + [
'user_id' => $user->id,
'subtotal' => $subtotal,
'coupon_code' => $coupon?->code,
'discount' => $discount,
'shipping_name' => $shipping->name,
'shipping_charge' => $shipping->charge,
'total' => $subtotal - $discount + $shipping->charge,
]);
foreach ($products as $product) {
$order->items()->create([
'product_id' => $product->id,
'product_name' => $product->name,
'price' => $product->price,
'quantity' => $cart[$product->id],

]);
$product->decrement('stock', $cart[$product->id]);
}
return $order;
}
}