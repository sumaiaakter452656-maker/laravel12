<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Coupon;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class CouponController extends Controller
{
    public function index()
    {


        return view('admin.coupons.index', ['coupons' => Coupon::latest('id')->get()]);
    }
    public function store(Request $request)
    {
        $request->merge(['code' => strtoupper(trim((string) $request->code))]);
        Coupon::create($request->validate([
            'code' => 'required|alpha_dash|max:50|unique:coupons',
            'type' => 'required|in:percent,fixed',
            'value' => ['required', 'numeric', 'gt:0', Rule::when(
                $request->type === 'percent',

                'max:100'
            )],

            'min_order' => 'required|numeric|min:0',
            'max_uses' => 'nullable|integer|min:1',
            'expires_at' => 'nullable|date|after_or_equal:today',
        ]));
        return back()->with('success', 'Coupon added.');
    }
    // Turns the coupon on or off
    public function update(Coupon $coupon)
    {
        $coupon->update(['is_active' => ! $coupon->is_active]);
        return back()->with('success', 'Coupon updated.');
    }
    public function destroy(Coupon $coupon)
    {
        $coupon->delete();
        return back()->with('success', 'Coupon deleted.');
    }
}
