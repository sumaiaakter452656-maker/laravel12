@extends('layouts.admin')
@section('title', 'Dashboard')
@section('content')
<div class="row g-3">
@foreach (['Products' => $products, 'Pending orders' => $pending, 'Delivered sales' =>
'৳'.number_format($sales, 2)] as $label => $value)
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