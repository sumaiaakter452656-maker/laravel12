@extends('backend.layouts.app')

@section('main')

<main class="app-main">
        <!--begin::App Content Header-->
        <div class="app-content-header">
          <!--begin::Container-->
          <div class="container-fluid">
            <!--begin::Row-->
            <div class="row">
              <div class="col-sm-6">
                <h1 class="mb-0 fs-3">Sample Page</h1>
              </div>
              <div class="col-sm-6">
                <nav aria-label="breadcrumb">
                  <ol class="breadcrumb float-sm-end">
                    <li class="breadcrumb-item"><a href="#">Home</a></li>
                    <li class="breadcrumb-item active" aria-current="page">Dashboard</li>
                  </ol>
                </nav>
              </div>
            </div>
            <!--end::Row-->
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content Header-->
        <!--begin::App Content-->
        <div class="app-content">
          <!--begin::Container-->
          <div class="container-fluid">
            <div class="col-lg-10">
                <div class="card card-success card-outline mb-4">
                  <div class="card-header">
                    <div class="card-title">Products Entry</div>
                  </div>
                  <div class="card-body">
                    <p class="text-secondary small">
                      For browser-native validation feedback, omit
                      <code>novalidate</code> and the <code>.needs-validation</code> class.
                    </p>
                    <form action="{{ route('products.store') }}" method="post" enctype="multipart/form-data">
                      @csrf
                      <div class="mb-3">
                        <label class="form-label" for="defaultEmail">Product Name</label>
                        <input type="text" name="name" class="form-control" id="defaultEmail" required value="{{ old('name') }}" />
                        @error('name')
                            <div class="alert alert-danger">{{ $message }}</div>
                        @enderror
                      </div>
                      <div class="mb-3">
                        <label class="form-label" for="defaultUrl">Product Details</label>
                        <textarea name="description" row="10" class="form-control" id="defaultUrl" required >{{ old('description') }}</textarea>
                        @error('description')
                            <div class="alert alert-danger">{{ $message }}</div>
                        @enderror
                      </div>

                      <div class="mb-3">
                        <label class="form-label" for="defaultEmail">Product Name</label>
                        <select name="category" id="" class="form-control">
                          <option value="" selected disabled>Select Category</option>
                          @foreach($cats as $cat)
                            <option value="{{ $cat['id'] }}">{{ $cat['cat_name'] }}</option>
                          @endforeach
                        </select>
                        @error('category')
                            <div class="alert alert-danger">{{ $message }}</div>
                        @enderror
                      </div>

                      <div class="mb-3">
                        <label class="form-label" for="defaultUrl">Price</label>
                        <input type="number" name="price" class="form-control" id="defaultUrl" required value="{{ old('price') }}" />
                        @error('price')
                            <div class="alert alert-danger">{{ $message }}</div>
                        @enderror
                      </div>
                      <div class="mb-3">
                        <label class="form-label" for="defaultUrl">Quantity</label>
                        <input type="number" name="quantity" class="form-control" id="defaultUrl" required value="{{ old('quantity') }}" />
                        @error('quantity')
                            <div class="alert alert-danger">{{ $message }}</div>
                        @enderror
                      </div>

                      <div class="mb-3">
                        <label class="form-label" for="defaultUrl">Featured Photo</label>
                        <input type="file" name="featured_photo" class="form-control" id="defaultUrl"  value="{{ old('featured_photo') }}" />
                        @error('featured_photo')
                            <div class="alert alert-danger">{{ $message }}</div>
                        @enderror
                      </div>
                      
                      <button class="btn btn-success" type="submit">
                        Submit 
                      </button>
                    </form>

                    <hr class="my-4" />
<!-- 
                    <p class="text-secondary small">
                      Add <code>.needs-validation-tooltip</code> in place of
                      <code>.needs-validation</code> to swap inline feedback for floating tooltips.
                    </p> -->
                    <!-- <form class="needs-validation-tooltip position-relative" novalidate>
                      <div class="row g-3">
                        <div class="col-md-6">
                          <label for="vt-first" class="form-label">First name</label>
                          <input
                            type="text"
                            class="form-control"
                            id="vt-first"
                            value="Jane"
                            required
                          />
                          <div class="valid-tooltip">Looks good!</div>
                        </div>
                        <div class="col-md-6">
                          <label for="vt-username" class="form-label">Username</label>
                          <input type="text" class="form-control" id="vt-username" required />
                          <div class="invalid-tooltip">Please choose a username.</div>
                        </div>
                        <div class="col-12">
                          <button class="btn btn-success" type="submit">Submit (tooltip)</button>
                        </div>
                      </div>
                    </form> -->
                  </div>
                </div>
              </div>
            <!--begin::Row-->
           
            <!--end::Row-->
            <!--begin::Row-->
            <div class="row">
              <!-- Start col -->
             
              <!-- /.Start col -->

              <!-- Start col -->
             
              <!-- /.Start col -->
            </div>
            <!-- /.row (main row) -->
          </div>
          <!--end::Container-->
        </div>
        <!--end::App Content-->
      </main>

@endsection