<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;

class DashboardController extends Controller
{
    public function index()
    {
        return view('admin.dashboard', [
            'products' => Product::count(),
            'pending' => Order::where('status', 'pending')->count(),
            'sales' => Order::where('status', 'delivered')->sum('total'),
        ]);
    }
}
