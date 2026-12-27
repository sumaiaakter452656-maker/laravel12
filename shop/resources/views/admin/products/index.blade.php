@extends('layouts.admin')
@section('title', 'Products')
@section('content')
<a class="btn btn-primary mb-3" href="{{ route('admin.products.create') }}">Add product</a>
<table class="table table-striped align-middle">
<thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
<tbody>
@forelse ($products as $product)
<tr>
<td>{{ $product->name }}</td>
<td>{{ $product->category->name }}</td>
<td>৳{{ $product->price }}</td>
<td>{{ $product->stock }}</td>
<td class="text-end">
<a class="btn btn-sm btn-outline-primary" href="{{ route('admin.products.edit',

$product) }}">Edit</a>

<form class="d-inline" method="POST" action="{{ route('admin.products.destroy',

$product) }}"

onsubmit="return confirm('Delete this product?')">
@csrf
@method('DELETE')
<button class="btn btn-sm btn-outline-danger">Delete</button>
</form>
</td>
</tr>
@empty
<tr><td colspan="5">No products yet.</td></tr>
@endforelse
</tbody>
</table>
{{ $products->links() }}
@endsection