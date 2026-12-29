<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ShopController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->validate([
            'search' => 'nullable|string|max:100',
            'category' => 'nullable|integer',
            'min' => 'nullable|numeric|min:0',
            'max' => 'nullable|numeric|min:0',
            'sort' => 'nullable|in:newest,price_low,price_high',
        ]);
        // when() adds the condition only if the filter was filled in.
        $products = Product::with('category')
            ->when($filters['search'] ?? null, fn($q, $text) => $q->where('name', 'like', "%{$text}%"))

            ->when($filters['category'] ?? null, fn($q, $id) => $q->where('category_id', $id))
            ->when($filters['min'] ?? null, fn($q, $min) => $q->where('price', '>=', $min))
            ->when($filters['max'] ?? null, fn($q, $max) => $q->where('price', '<=', $max));
        match ($filters['sort'] ?? 'newest') {
            'price_low' => $products->orderBy('price'),
            'price_high' => $products->orderByDesc('price'),
            default => $products->latest('id'),
        };
        return Inertia::render('Home', [
            'products' => $products->paginate(8)->withQueryString(),
            'categories' => Category::orderBy('name')->get(['id', 'name']),
            'filters' => (object) $filters,
        ]);
    }
    public function show(Product $product)
    {
        return Inertia::render('ProductShow', ['product' => $product->load('category')]);
    }
}
