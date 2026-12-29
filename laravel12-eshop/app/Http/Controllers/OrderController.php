<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('MyOrders', [
            'orders' => $request->user()->orders()->withCount('items')->latest('id')->get(),
        ]);
    }
    public function show(Request $request, Order $order)
    {
        // A customer may open only their own order.
        abort_unless($order->user_id === $request->user()->id, 403);
        return Inertia::render('OrderShow', [
            'order' => $order->load('items'),
            'canPay' => $order->canPayOnline(),
            'deliveryTime' => $order->deliverySlot?->label,
        ]);
    }
}
