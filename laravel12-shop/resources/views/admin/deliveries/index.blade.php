@extends('layouts.admin')

@section('title', 'My deliveries')

@section('content')
    <p class="text-secondary">
        {{ $orders->count() }} to deliver. {{ $deliveredToday }} delivered today.
    </p>

    <div class="row g-3">
        @forelse ($orders as $order)
            <div class="col-md-6">
                <div class="card h-100">
                    <div class="card-header d-flex justify-content-between">
                        <strong>#{{ $order->id }}</strong>
                        <span>{{ $order->deliverySlot?->label ?? 'No delivery time' }}</span>
                    </div>
                    <div class="card-body">
                        <p class="mb-2">
                            <strong>{{ $order->name }}</strong><br>
                            <a href="tel:{{ $order->phone }}">{{ $order->phone }}</a><br>
                            {{ $order->address }}, {{ $order->city }} {{ $order->postcode }}
                        </p>
                        <p class="small text-secondary mb-2">
                            @php $count = $order->items->sum('quantity'); @endphp
                            {{ $count }} {{ Str::plural('item', $count) }}:
                            {{ $order->items->pluck('product_name')->join(', ') }}
                        </p>
                        @if ($order->payment_method === 'cod' && $order->payment_status !== 'paid')
                            <div class="alert alert-warning py-1 mb-0">
                                Collect <strong>৳{{ $order->total }}</strong> in cash
                            </div>
                        @elseif ($order->payment_status === 'paid')
                            <div class="alert alert-success py-1 mb-0">Already paid</div>
                        @else
                            <div class="alert alert-danger py-1 mb-0">
                                Not paid yet. Ask the shop before you deliver.
                            </div>
                        @endif
                    </div>
                    <div class="card-footer text-end">
                        <form method="POST" action="{{ route('admin.deliveries.update', $order) }}"
                            onsubmit="return confirm('Mark order #{{ $order->id }} delivered?')">
                            @csrf
                            @method('PUT')
                            <button class="btn btn-success">Mark delivered</button>
                        </form>
                    </div>
                </div>
            </div>
        @empty
            <p>Nothing to deliver right now.</p>
        @endforelse
    </div>
@endsection
