@extends('layouts.admin')
@section('title', 'Coupons')
@section('content')
<form class="row g-2 align-items-end mb-4" method="POST" action="{{ route('admin.coupons.store')
}}">
    @csrf
    <label class="col-md-2">Code
        <input class="form-control" name="code" value="{{ old('code') }}" required>
    </label>
    <label class="col-md-2">Type
        <select class="form-select" name="type">
            <option value="percent">Percent (%)</option>
            <option value="fixed" @selected(old('type')==='fixed' )>Fixed (৳)</option>
        </select>
    </label>
    <label class="col-md-1">Value
        <input class="form-control" type="number" step="0.01" name="value" value="{{ old('value')
}}" required>
    </label>
    <label class="col-md-2">Minimum order
        <input class="form-control" type="number" step="0.01" name="min_order" value="{{
old('min_order', 0) }}" required>

    </label>
    <label class="col-md-2">Maximum uses
        <input class="form-control" type="number" name="max_uses" value="{{ old('max_uses') }}"
            placeholder="No limit">
    </label>
    <label class="col-md-2">Last day
        <input class="form-control" type="date" name="expires_at" value="{{ old('expires_at')
}}">
    </label>
    <div class="col-md-1"><button class="btn btn-primary w-100">Add</button></div>
</form>
<table class="table table-striped align-middle">
    <thead>
        <tr>
            <th>Code</th>
            <th>Discount</th>
            <th>Min. order</th>
            <th>Used</th>
            <th>Last day</th>
            <th></th>
        </tr>
    </thead>
    <tbody>
        @foreach ($coupons as $coupon)
        <tr>
            <td>{{ $coupon->code }}</td>
            <td>{{ $coupon->type === 'percent' ? $coupon->value.'%' : '৳'.$coupon->value }}</td>
            <td>৳{{ $coupon->min_order }}</td>
            <td>{{ $coupon->used_count }} / {{ $coupon->max_uses ?? 'no limit' }}</td>
            <td>{{ $coupon->expires_at?->format('d M Y') ?? '-' }}</td>
            <td class="text-end">
                <form class="d-inline" method="POST" action="{{ route('admin.coupons.update',

$coupon) }}">

                    @csrf
                    @method('PUT')
                    <button class="btn btn-sm btn-outline-secondary">{{ $coupon->is_active ?

'Turn off' : 'Turn on' }}</button>

                </form>
                <form class="d-inline" method="POST" action="{{ route('admin.coupons.destroy',

$coupon) }}">

                    @csrf
                    @method('DELETE')
                    <button class="btn btn-sm btn-outline-danger">Delete</button>
                </form>
            </td>
        </tr>
        @endforeach
    </tbody>
</table>
@endsection