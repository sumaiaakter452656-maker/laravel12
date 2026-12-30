@extends('layouts.admin')
@section('title', 'Dashboard')
@section('content')
@php
    $cards = ['Products' => $products, 'Pending orders' => $pending];
    // Money totals only for users who may see reports
    if (auth()->user()->can('view reports')) {
        $cards['Delivered sales'] = '৳'.number_format($sales, 2);
    }
@endphp
<div class="row g-3">
    @foreach ($cards as $label => $value)
    <div class="col-md-4">
        <div class="card">
            <div class="card-body">
                <div class="text-secondary">{{ $label }}</div>
                <div class="fs-3 fw-bold">{{ $value }}</div>
            </div>
        </div>
    </div>
    @endforeach
</div>
@endsection