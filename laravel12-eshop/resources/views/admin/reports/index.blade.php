@extends('layouts.admin')

@section('title', 'Reports')

@section('content')
    {{-- GET form: the dates go in the address, so a report can be bookmarked --}}
    <form class="d-flex flex-wrap gap-2 align-items-end mb-4" method="GET"
        action="{{ route('admin.reports.index') }}">
        <label class="form-label mb-0">From
            <input class="form-control" type="date" name="from"
                value="{{ $from->toDateString() }}">
        </label>
        <label class="form-label mb-0">To
            <input class="form-control" type="date" name="to" value="{{ $to->toDateString() }}">
        </label>
        <button class="btn btn-primary">Show</button>
    </form>

    @php
        $cards = [
            'Orders' => $orderCount,
            'Sales' => '৳'.number_format($sales, 2),
            'Average order' => '৳'.number_format($orderCount ? $sales / $orderCount : 0, 2),
        ];
        // The longest bar in the chart is the best day
        $best = $daily->max('sales') ?: 1;
    @endphp
    <div class="row g-3 mb-4">
        @foreach ($cards as $label => $value)
            <div class="col-md-4">
                <div class="card card-body">
                    <div class="text-secondary">{{ $label }}</div>
                    <div class="fs-3 fw-bold">{{ $value }}</div>
                </div>
            </div>
        @endforeach
    </div>

    <h3 class="h6">Sales by day</h3>
    @forelse ($daily as $day)
        <div class="d-flex align-items-center gap-2 mb-1">
            <span class="small" style="width: 90px">
                {{ Carbon\Carbon::parse($day->day)->format('D j M') }}
            </span>
            <div class="progress flex-grow-1" role="progressbar" style="height: 18px"
                aria-label="Sales on {{ $day->day }}">
                <div class="progress-bar" style="width: {{ $day->sales / $best * 100 }}%"></div>
            </div>
            <span class="small text-end" style="width: 170px">
                {{ $day->orders }} {{ Str::plural('order', $day->orders) }},
                ৳{{ number_format($day->sales, 2) }}
            </span>
        </div>
    @empty
        <p class="text-secondary">No orders between these dates.</p>
    @endforelse

    <div class="row g-4 mt-2">
        <div class="col-md-6">
            <h3 class="h6">Top products</h3>
            <table class="table table-sm">
                <tr>
                    <th>Product</th>
                    <th class="text-end">Sold</th>
                    <th class="text-end">Amount</th>
                </tr>
                @forelse ($topProducts as $product)
                    <tr>
                        <td>{{ $product->product_name }}</td>
                        <td class="text-end">{{ $product->sold }}</td>
                        <td class="text-end">৳{{ number_format($product->amount, 2) }}</td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="3" class="text-secondary">Nothing sold.</td>
                    </tr>
                @endforelse
            </table>
        </div>
        <div class="col-md-6">
            <h3 class="h6">Low stock (5 or fewer left)</h3>
            <table class="table table-sm">
                <tr>
                    <th>Product</th>
                    <th class="text-end">Stock</th>
                </tr>
                @forelse ($lowStock as $product)
                    <tr @class(['table-danger' => $product->stock === 0])>
                        <td>{{ $product->name }}</td>
                        <td class="text-end">{{ $product->stock }}</td>
                    </tr>
                @empty
                    <tr>
                        <td colspan="2" class="text-secondary">All products have enough stock.</td>
                    </tr>
                @endforelse
            </table>
        </div>
    </div>
@endsection
