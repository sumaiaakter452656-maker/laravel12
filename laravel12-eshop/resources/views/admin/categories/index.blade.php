@extends('layouts.admin')
@section('title', 'Categories')
@section('content')
<form class="d-flex gap-2 mb-4" method="POST" action="{{ route('admin.categories.store') }}"
    style="max-width: 420px">
    @csrf
    <input class="form-control" name="name" placeholder="New category" aria-label="New category"
        required>
    <button class="btn btn-primary">Add</button>
</form>
<table class="table table-striped align-middle">
    <thead>
        <tr>
            <th>Name</th>
            <th>Products</th>
            <th></th>
        </tr>
    </thead>
    <tbody>
        @foreach ($categories as $category)
        <tr>
            <td>{{ $category->name }}</td>
            <td>{{ $category->products_count }}</td>
            <td class="text-end">
                <form method="POST" action="{{ route('admin.categories.destroy', $category) }}">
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