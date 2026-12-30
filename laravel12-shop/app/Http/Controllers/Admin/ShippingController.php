<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ShippingMethod;
use Illuminate\Http\Request;

class ShippingController extends Controller
{
    public function index()
    {
        return view('admin.shipping.index', ['methods' => ShippingMethod::all()]);
    }
    public function store(Request $request)
    {
        ShippingMethod::create($this->validated($request));
        return back()->with('success', 'Shipping method added.');
    }
    public function update(Request $request, ShippingMethod $shipping)
    {
        $shipping->update($this->validated($request) + [
            'is_active' => $request->boolean('is_active'),
        ]);
        return back()->with('success', 'Shipping method updated.');
    }
    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => 'required|string|max:255',
            'charge' => 'required|numeric|min:0|max:100000',
        ]);
    }
}
