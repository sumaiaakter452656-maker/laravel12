<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Support\Cart;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CartController extends Controller
{

    public function index()
    {
        return Inertia::render('Cart', ['cart' => Cart::summary()]);
    }
    public function store(Request $request, Product $product)
    {
        $data = $request->validate(['quantity' => 'required|integer|min:1']);
        $quantity = (Cart::raw()[$product->id] ?? 0) + $data['quantity'];
        if ($quantity > $product->stock) {
            return back()->with('error', "Only {$product->stock} in stock.");
        }
        Cart::set($product->id, $quantity);
        return back()->with('success', "{$product->name} added to cart.");
    }
    public function update(Request $request, Product $product)
    {
        $data = $request->validate(['quantity' => 'required|integer|min:1']);
        if ($data['quantity'] > $product->stock) {
            return back()->with('error', "Only {$product->stock} in stock.");
        }
        Cart::set($product->id, $data['quantity']);
        return back();
    }
    public function destroy(Product $product)
    {
        Cart::remove($product->id);
        return back()->with('success', 'Item removed.');
    }
}
