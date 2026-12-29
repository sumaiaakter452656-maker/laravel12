@extends('layouts.admin')

@section('title', 'Products')

@section('content')
    @php
        // After a failed form: "create" or "edit", from the hidden "form" field
        $failed = $errors->any() && in_array(old('form'), ['create', 'edit'])
            ? old('form') : null;
        // The form's address after an error. Otherwise the script sets it.
        $formUrl = $failed === 'edit' && old('product_id')
            ? route('admin.products.update', old('product_id'))
            : route('admin.products.store');
        // The product that was being edited, to show its current image again
        $editing = $failed === 'edit' ? $products->firstWhere('id', old('product_id')) : null;
    @endphp

    <button class="btn btn-primary mb-3" data-bs-toggle="modal" data-bs-target="#productModal">
        <i class="bi bi-plus-lg"></i> Add product
    </button>

    {{-- READ: the list of products --}}
    <table class="table table-striped align-middle">
        <thead>
            <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th></th>
            </tr>
        </thead>
        <tbody>
            @forelse ($products as $product)
                <tr>
                    <td>{{ $product->name }}</td>
                    <td>{{ $product->category->name }}</td>
                    <td>৳{{ $product->price }}</td>
                    <td>{{ $product->stock }}</td>
                    <td class="text-end text-nowrap">
                        {{-- The same modal opens, filled with this product's details --}}
                        <button class="btn btn-sm btn-outline-primary"
                            data-bs-toggle="modal" data-bs-target="#productModal"
                            data-url="{{ route('admin.products.update', $product) }}"
                            data-id="{{ $product->id }}" data-name="{{ $product->name }}"
                            data-category="{{ $product->category_id }}"
                            data-description="{{ $product->description }}"
                            data-price="{{ $product->price }}" data-stock="{{ $product->stock }}"
                            data-image="{{ $product->image_url }}">
                            Edit
                        </button>
                        <button class="btn btn-sm btn-outline-danger"
                            data-bs-toggle="modal" data-bs-target="#deleteProduct"
                            data-url="{{ route('admin.products.destroy', $product) }}"
                            data-name="{{ $product->name }}">
                            Delete
                        </button>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="5">No products yet.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
    {{ $products->links() }}

    {{-- CREATE and UPDATE: one modal for both "Add product" and "Edit product" --}}
    <div class="modal fade" id="productModal" tabindex="-1" aria-labelledby="productModalTitle"
        aria-hidden="true">
        <div class="modal-dialog modal-lg">
            <form class="modal-content" method="POST" action="{{ $formUrl }}"
                enctype="multipart/form-data">
                @csrf
                {{-- POST adds a product, PUT changes one. The script switches it. --}}
                <input type="hidden" name="_method"
                    value="{{ $failed === 'edit' ? 'PUT' : 'POST' }}">
                <input type="hidden" name="form" value="{{ $failed ?? 'create' }}">
                <input type="hidden" name="product_id" value="{{ old('product_id') }}">
                <div class="modal-header">
                    <h5 class="modal-title" id="productModalTitle">
                        {{ $failed === 'edit' ? 'Edit product' : 'Add product' }}
                    </h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    @if ($failed)
                        <div class="alert alert-danger">{{ $errors->first() }}</div>
                    @endif
                    <div class="row">
                        <label class="col-md-8 form-label">Name
                            <input class="form-control" name="name" required
                                value="{{ $failed ? old('name') : '' }}">
                        </label>
                        <label class="col-md-4 form-label">Category
                            <select class="form-select" name="category_id" required>
                                <option value="">Choose...</option>
                                @foreach ($categories as $category)
                                    <option value="{{ $category->id }}"
                                        @selected($failed && old('category_id') == $category->id)>
                                        {{ $category->name }}
                                    </option>
                                @endforeach
                            </select>
                        </label>
                    </div>
                    <label class="form-label w-100">Description
                        <textarea class="form-control" name="description" rows="3"
                            >{{ $failed ? old('description') : '' }}</textarea>
                    </label>
                    <div class="row">
                        <label class="col form-label">Price
                            <input class="form-control" type="number" step="0.01" min="0"
                                name="price" required value="{{ $failed ? old('price') : '' }}">
                        </label>
                        <label class="col form-label">Stock
                            <input class="form-control" type="number" min="0" name="stock"
                                required value="{{ $failed ? old('stock') : '' }}">
                        </label>
                    </div>
                    <label class="form-label w-100">Image (up to 2 MB)
                        <input class="form-control" type="file" name="image" accept="image/*">
                    </label>
                    @if ($failed)
                        <div class="form-text">A browser cannot keep a chosen file after an
                            error. Choose the image again if you want to change it.</div>
                    @endif
                    {{-- The current image, when editing a product that has one --}}
                    <img id="productImage" @class(['mt-2 rounded', 'd-none' => ! $editing?->image])
                        src="{{ $editing?->image_url }}" alt="" height="80">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        Cancel
                    </button>
                    <button class="btn btn-primary">Save</button>
                </div>
            </form>
        </div>
    </div>

    {{-- DELETE: asks before deleting --}}
    <div class="modal fade" id="deleteProduct" tabindex="-1" aria-labelledby="deleteProductTitle"
        aria-hidden="true">
        <div class="modal-dialog">
            <form class="modal-content" method="POST">
                @csrf
                @method('DELETE')
                <div class="modal-header">
                    <h5 class="modal-title" id="deleteProductTitle">Delete product</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Delete <strong data-field="name"></strong>? Its image is deleted too.
                    Old orders keep the product's name and price.
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">
                        Cancel
                    </button>
                    <button class="btn btn-danger">Delete</button>
                </div>
            </form>
        </div>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const productModal = document.getElementById('productModal');
            const deleteModal = document.getElementById('deleteProduct');

            productModal.addEventListener('show.bs.modal', (event) => {
                const button = event.relatedTarget;
                if (!button) return; // opened by the code at the bottom, after an error
                const form = productModal.querySelector('form');
                const field = (name) => form.querySelector(`[name="${name}"]`);
                // "Add product" has no data-* attributes, so data.url is undefined
                const data = button.dataset;
                const editing = data.url !== undefined;

                productModal.querySelector('.modal-title').textContent =
                    editing ? 'Edit product' : 'Add product';
                form.action = editing ? data.url : @json(route('admin.products.store'));
                field('_method').value = editing ? 'PUT' : 'POST';
                field('form').value = editing ? 'edit' : 'create';
                field('product_id').value = data.id ?? '';
                field('name').value = data.name ?? '';
                field('category_id').value = data.category ?? '';
                field('description').value = data.description ?? '';
                field('price').value = data.price ?? '';
                field('stock').value = data.stock ?? '';
                field('image').value = ''; // empties the file box

                const image = document.getElementById('productImage');
                image.src = data.image ?? '';
                image.classList.toggle('d-none', !data.image);
                productModal.querySelectorAll('.alert, .form-text').forEach((el) => el.remove());
            });

            deleteModal.addEventListener('show.bs.modal', (event) => {
                const button = event.relatedTarget;
                deleteModal.querySelector('form').action = button.dataset.url;
                deleteModal.querySelector('[data-field="name"]').textContent =
                    button.dataset.name;
            });

            // A form failed validation: open the modal again, with the error in it
            @if ($failed)
                bootstrap.Modal.getOrCreateInstance(productModal).show();
            @endif
        });
    </script>
@endsection
