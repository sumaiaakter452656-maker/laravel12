<?php

namespace App\Http\Controllers;

use App\Models\Coupon;
use App\Support\Cart;
use Illuminate\Http\Request;

class CouponController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate(['code' => 'required|string|max:50']);
        $coupon = Coupon::where('code', strtoupper(trim($data['code'])))->first();
        $problem = $coupon
            ? $coupon->problem(Cart::summary()['subtotal'])
            : 'This coupon does not exist.';

        if ($problem) {
            return back()->withErrors(['code' => $problem]);
        }
        session(['coupon' => $coupon->code]);
        return back()->with('success', 'Coupon applied.');
    }
    public function destroy()
    {
        session()->forget('coupon');
        return back();
    }
}
