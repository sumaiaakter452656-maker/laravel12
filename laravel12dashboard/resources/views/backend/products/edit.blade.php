@extends('backend.layouts.app')

@section('main')

<main class="app-main">
  <div class="app-content">
    <div class="container-fluid">
      <div class="col-lg-10">
        <div class="card card-success card-outline mb-4">
          <div class="card-header">
            <div class="card-title">Edit Product</div>
          </div>
          <div class="card-body">
            <form action="{{ route('products.update', $product) }}" method="post">
              @csrf
              @method('DELETE')

              <div class="mb-3">
                <label class="form-label" for="name">Product Name</label>
                <input type="text" name="name" class="form-control" id="name" required value="{{ old('name', $product->name) }}">
                @error('name')
                  <div class="alert alert-danger">{{ $message }}</div>
                @enderror
              </div>

              <div class="mb-3">
                <label class="form-label" for="description">Product Details</label>
                <textarea name="description" rows="10" class="form-control" id="description" required>{{ old('description', $product->description) }}</textarea>
                @error('description')
                  <div class="alert alert-danger">{{ $message }}</div>
                @enderror
              </div>

              <div class="mb-3">
                <label class="form-label" for="price">Price</label>
                <input type="number" name="price" class="form-control" id="price" required value="{{ old('price', $product->price) }}">
                @error('price')
                  <div class="alert alert-danger">{{ $message }}</div>
                @enderror
              </div>

              <div class="mb-3">
                <label class="form-label" for="quantity">Quantity</label>
                <input type="number" name="quantity" class="form-control" id="quantity" required value="{{ old('quantity', $product->quantity) }}">
                @error('quantity')
                  <div class="alert alert-danger">{{ $message }}</div>
                @enderror
              </div>

              <button class="btn btn-success" type="submit">Update</button>
              <a href="{{ route('products.index') }}" class="btn btn-secondary">Cancel</a>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>

@endsection
