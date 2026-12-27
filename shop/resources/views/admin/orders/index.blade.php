@extends('layouts.admin')
@section('title', 'Orders')
@section('content')
<table class="table table-striped align-middle">
<thead><tr><th>No.</th><th>Customer</th><th>Date</th><th>Total</th><th>Payment</th>
<th>Status</th><th></th></tr></thead>
<tbody>
@forelse ($orders as $order)
<tr>
<td>#{{ $order->id }}</td>
<td>{{ $order->name }}</td>
<td>{{ $order->created_at->format('d M Y') }}</td>
<td>৳{{ $order->total }}</td>
<td>{{ strtoupper($order->payment_method) }}: {{ $order->payment_status }}</td>
<td>{{ ucfirst($order->status) }}</td>



<td class="text-end"><a class="btn btn-sm btn-outline-primary" href="{{

route('admin.orders.show', $order) }}">View</a></td>
</tr>
@empty
<tr><td colspan="7">No orders yet.</td></tr>
@endforelse
</tbody>
</table>
{{ $orders->links() }}
@endsection