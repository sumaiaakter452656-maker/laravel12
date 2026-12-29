<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Illuminate\Http\Request;

class DeliveryController extends Controller
{
    // Orders that are not finished yet can be given to someone
    private const OPEN = ['pending', 'processing'];

    // Admin: give an order to a delivery person, or take it away (empty choice)
    public function assign(Request $request, Order $order)
    {
        $data = $request->validate(['delivery_user_id' => 'nullable|exists:users,id']);
        $person = User::find($data['delivery_user_id'] ?? null);

        if ($person && ! $person->can('deliver orders')) {
            return back()->with('error', "{$person->name} does not deliver orders.");
        }
        if (! in_array($order->status, self::OPEN, true)) {
            return back()->with('error', 'This order is already finished.');
        }
        $order->update(['delivery_user_id' => $person?->id]);

        return back()->with('success', $person
            ? "Order #{$order->id} given to {$person->name}."
            : "Order #{$order->id} is not given to anyone now.");
    }

    // Delivery person: only their own open orders, the earliest delivery time first
    public function index(Request $request)
    {
        $orders = $request->user()->deliveries()
            ->whereIn('status', self::OPEN)
            ->with('deliverySlot', 'items')
            ->get()
            // Sort by "2027-01-05 10:00:00". Orders without a delivery time ("z") go last.
            ->sortBy(fn ($order) => $order->deliverySlot
                ? $order->deliverySlot->date->format('Y-m-d').' '.$order->deliverySlot->start_time
                : 'z');

        return view('admin.deliveries.index', [
            'orders' => $orders,
            'deliveredToday' => $request->user()->deliveries()
                ->where('status', 'delivered')->whereDate('updated_at', today())->count(),
        ]);
    }

    public function update(Request $request, Order $order)
    {
        // The order's number is in the address, so check it is really this user's order
        abort_unless($order->delivery_user_id === $request->user()->id, 403);

        if (! in_array($order->status, self::OPEN, true)) {
            return back()->with('error', 'This order is already finished.');
        }
        // Cash is collected at the door
        $order->update(['status' => 'delivered']
            + ($order->payment_method === 'cod' ? ['payment_status' => 'paid'] : []));

        return back()->with('success', "Order #{$order->id} delivered.");
    }
}
