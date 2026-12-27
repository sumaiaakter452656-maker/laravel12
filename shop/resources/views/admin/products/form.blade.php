@extends('layouts.admin')
@section('title', $product->exists ? 'Edit product' : 'Add product')
@section('content')
<form method="POST" enctype="multipart/form-data" style="max-width: 600px"
action="{{ $product->exists ? route('admin.products.update', $product) :
route('admin.products.store') }}">
@csrf
@if ($product->exists)
@method('PUT')
@endif
<div class="mb-3">
<label class="form-label" for="name">Name</label>



<input class="form-control" id="name" name="name" value="{{ old('name', $product->name)
}}" required>
</div>
<div class="mb-3">
<label class="form-label" for="category_id">Category</label>
<select class="form-select" id="category_id" name="category_id" required>
@foreach ($categories as $category)
<option value="{{ $category->id }}" @selected(old('category_id', $product->category_id ?? '') == $category->id)>
    {{ $category->name }}
</option>

@endforeach
</select>
</div>
<div class="mb-3">
<label class="form-label" for="description">Description</label>
<textarea class="form-control" id="description" name="description" rows="4">{{
old('description', $product->description) }}</textarea>
</div>
<div class="row">
<div class="col mb-3">
<label class="form-label" for="price">Price</label>
<input class="form-control" id="price" type="number" step="0.01" min="0" name="price"

value="{{ old('price', $product->price) }}" required>
</div>
<div class="col mb-3">
<label class="form-label" for="stock">Stock</label>
<input class="form-control" id="stock" type="number" min="0" name="stock" value="{{

old('stock', $product->stock) }}" required>
</div>
</div>
<div class="mb-3">
<label class="form-label" for="image">Image (up to 2 MB)</label>
<input class="form-control" id="image" type="file" name="image" accept="image/*">
@if ($product->image)
<img class="mt-2 rounded" src="{{ $product->image_url }}" alt="" height="80">
@endif
</div>
<button class="btn btn-primary">Save</button>
</form>
@endsection