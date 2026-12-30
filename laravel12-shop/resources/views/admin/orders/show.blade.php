@extends('layouts.admin')
@section('title', 'Order #'.$order->id)
@section('content')
<p>
    <strong>{{ $order->name }}</strong> ({{ $order->user->email }})<br>
    {{ $order->phone }}<br>
    {{ $order->address }}, {{ $order->city }} {{ $order->postcode }}
</p>
<table class="table">
    <thead>
        <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
        </tr>
    </thead>
    <tbody>
        @foreach ($order->items as $item)
        <tr>
            <td>{{ $item->product_name }}</td>
            <td>৳{{ $item->price }}</td>
            <td>{{ $item->quantity }}</td>
            <td>৳{{ number_format($item->price * $item->quantity, 2) }}</td>
        </tr>
        @endforeach
    </tbody>
</table>
<p>
    Subtotal: ৳{{ $order->subtotal }}<br>
    Discount: ৳{{ $order->discount }} {{ $order->coupon_code ? "({$order->coupon_code})" : '' }}
    <br>
    Shipping: ৳{{ $order->shipping_charge }} ({{ $order->shipping_name }})<br>
    <strong class="fs-5">Total: ৳{{ $order->total }}</strong><br>
    Payment: {{ strtoupper($order->payment_method) }}, <strong>{{ $order->payment_status }}
    </strong><br>
    Delivery time: {{ $order->deliverySlot?->label ?? 'not chosen' }}
</p>
<form class="d-flex gap-2" method="POST" action="{{ route('admin.orders.update', $order) }}"
    style="max-width: 360px">
    @csrf
    @method('PUT')
    <select class="form-select" name="status" aria-label="Status">
        @foreach (App\Models\Order::STATUSES as $status)
        <option value="{{ $status }}" @selected($order->status === $status)>{{

ucfirst($status) }}</option>
        @endforeach
    </select>
    <button class="btn btn-primary">Update</button>
</form>

{{-- Give the order to a delivery person --}}
@can('manage delivery')
<form class="d-flex gap-2 mt-3" method="POST" style="max-width: 360px"
    action="{{ route('admin.orders.assign', $order) }}">
    @csrf
    @method('PUT')
    <select class="form-select" name="delivery_user_id" aria-label="Delivery person">
        <option value="">Not given to anyone</option>
        @foreach ($deliveryPeople as $person)
        <option value="{{ $person->id }}" @selected($order->delivery_user_id === $person->id)>
            {{ $person->name }}
        </option>
        @endforeach
    </select>
    <button class="btn btn-outline-primary text-nowrap">Give to</button>
</form>
@endcan
@endsection