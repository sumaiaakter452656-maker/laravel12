@extends('layouts.admin')
@section('title', 'Shipping methods')
@section('content')
<p class="text-secondary">Turn a method off instead of deleting it.</p>
@foreach ($methods as $method)
<form class="d-flex gap-2 align-items-center mb-2" method="POST" action="{{
route('admin.shipping.update', $method) }}">
    @csrf
    @method('PUT')
    <input class="form-control" name="name" value="{{ $method->name }}" aria-label="Name"
        required>
    <input class="form-control w-auto" type="number" step="0.01" min="0" name="charge"
        value="{{ $method->charge }}" aria-label="Charge" required>
    <label class="text-nowrap"><input type="checkbox" name="is_active" value="1"
            @checked($method->is_active)> Active</label>
    <button class="btn btn-outline-primary">Save</button>
</form>
@endforeach
<h3 class="h6 mt-4">Add a method</h3>
<form class="d-flex gap-2" method="POST" action="{{ route('admin.shipping.store') }}">
    @csrf
    <input class="form-control" name="name" placeholder="Name" aria-label="New method name"
        required>
    <input class="form-control w-auto" type="number" step="0.01" min="0" name="charge"
        placeholder="Charge" aria-label="New method charge" required>
    <button class="btn btn-primary">Add</button>
</form>
@endsection