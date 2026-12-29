<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class OrderController extends Controller
{

    public function index()
    {
        return view('admin.orders.index', [
            'orders' => Order::with('deliverySlot', 'deliveryUser')->latest('id')->paginate(10),
        ]);
    }
    public function show(Order $order)
    {
        return view('admin.orders.show', [
            'order' => $order->load('items', 'user', 'deliverySlot', 'deliveryUser'),
            // Everyone who may deliver: Spatie finds them through their roles
            'deliveryPeople' => User::permission('deliver orders')->orderBy('name')->get(),
        ]);
    }
    public function update(Request $request, Order $order)
    {
        $data = $request->validate(['status' => ['required', Rule::in(Order::STATUSES)]]);
        $changed = DB::transaction(function () use ($order, $data) {
            $order = Order::lockForUpdate()->findOrFail($order->id);
            if ($order->status === 'cancelled') {
                return false; // a cancelled order stays cancelled
            }
            if ($data['status'] === 'cancelled') {
                foreach ($order->items as $item) { // put the stock back
                    Product::where('id', $item->product_id)->increment('stock', $item->quantity);
                }
            }
            // Cash is collected at the door
            if ($data['status'] === 'delivered' && $order->payment_method === 'cod') {
                $data['payment_status'] = 'paid';
            }
            return $order->update($data);
        });
        return $changed
            ? back()->with('success', 'Order updated.')
            : back()->with('error', 'A cancelled order cannot be changed.');
    }
}
