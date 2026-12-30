<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    // A product with this many or fewer left is "low stock"
    private const LOW_STOCK = 5;

    public function index(Request $request)
    {
        // With no dates chosen, show the last 30 days
        $request->mergeIfMissing([
            'from' => today()->subDays(29)->toDateString(),
            'to' => today()->toDateString(),
        ]);
        $data = $request->validate([
            'from' => 'required|date',
            'to' => 'required|date|after_or_equal:from',
        ]);
        $from = Carbon::parse($data['from'])->startOfDay();
        $to = Carbon::parse($data['to'])->endOfDay();

        // Orders placed in the date range. Cancelled orders are not sales.
        $orders = Order::where('status', '!=', 'cancelled')
            ->whereBetween('created_at', [$from, $to]);

        // One row for each day: the day, the number of orders and their total
        $daily = (clone $orders)
            ->selectRaw('DATE(created_at) as day, COUNT(*) as orders, SUM(total) as sales')
            ->groupBy('day')->orderBy('day')
            ->get();

        // The 5 products sold most in the same orders
        $topProducts = OrderItem::whereIn('order_id', (clone $orders)->select('id'))
            ->selectRaw('product_name, SUM(quantity) as sold, SUM(price * quantity) as amount')
            ->groupBy('product_name')->orderByDesc('sold')
            ->limit(5)->get();

        return view('admin.reports.index', [
            'from' => $from,
            'to' => $to,
            'daily' => $daily,
            'orderCount' => $daily->sum('orders'),
            'sales' => $daily->sum('sales'),
            'topProducts' => $topProducts,
            'lowStock' => Product::where('stock', '<=', self::LOW_STOCK)->orderBy('stock')->get(),
        ]);
    }
}
