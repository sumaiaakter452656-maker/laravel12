<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\DeliverySlot;
use Carbon\Carbon;
use Illuminate\Http\Request;

class DeliverySlotController extends Controller
{
    public function index()
    {
        return view('admin.delivery-slots.index', [
            'slots' => DeliverySlot::whereDate('date', '>=', today())
                ->withCount('activeOrders')
                ->orderBy('date')->orderBy('start_time')
                ->paginate(20),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'date' => 'required|date|after:today',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'capacity' => 'required|integer|min:1|max:100',
            'days' => 'required|integer|min:1|max:14', // repeat on the days after
        ]);

        $added = 0;
        foreach (range(0, $data['days'] - 1) as $day) {
            // firstOrCreate skips a slot that is already there
            $slot = DeliverySlot::firstOrCreate(
                [
                    'date' => Carbon::parse($data['date'])->addDays($day),
                    'start_time' => $data['start_time'].':00',
                ],
                ['end_time' => $data['end_time'].':00', 'capacity' => $data['capacity']],
            );
            $added += $slot->wasRecentlyCreated ? 1 : 0;
        }

        return back()->with('success', "{$added} delivery times added.");
    }

    public function destroy(DeliverySlot $deliverySlot)
    {
        if ($deliverySlot->orders()->exists()) {
            return back()->with('error', 'Orders use this delivery time, so it cannot be deleted.');
        }
        $deliverySlot->delete();

        return back()->with('success', 'Delivery time deleted.');
    }
}
