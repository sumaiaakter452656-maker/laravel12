<?php
namespace App\Support;
use App\Models\Coupon;
use App\Models\Product;
// The cart is kept in the session as [product_id => quantity].
class Cart
{
public static function raw(): array
{
return session('cart', []);
}
public static function set(int $productId, int $quantity): void
{
$cart = self::raw();
$cart[$productId] = $quantity;
session(['cart' => $cart]);
}
public static function remove(int $productId): void
{



$cart = self::raw();
unset($cart[$productId]);
session(['cart' => $cart]);
}
public static function clear(): void
{
session()->forget(['cart', 'coupon']);
}
public static function count(): int
{
return array_sum(self::raw());
}
// Prices always come from the database, never from the browser.
public static function summary(): array
{
$cart = self::raw();
$items = Product::whereIn('id', array_keys($cart))->get()
->map(fn (Product $product) => [
'product' => $product,
'quantity' => $cart[$product->id],
'subtotal' => $product->price * $cart[$product->id],
])->values();
$subtotal = (float) $items->sum('subtotal');
$coupon = Coupon::where('code', session('coupon'))->first();
// Drop the coupon if it no longer fits, e.g. after an item was removed.
if ($coupon?->problem($subtotal)) {
$coupon = null;
}
return [
'items' => $items,
'subtotal' => $subtotal,
'coupon' => $coupon?->code,
'discount' => $coupon ? $coupon->discountFor($subtotal) : 0,
];
}
}