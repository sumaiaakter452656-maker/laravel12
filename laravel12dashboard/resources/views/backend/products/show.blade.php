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
            <!--begin::Row-->
           
            <!--end::Row-->
            <!--begin::Row-->
            <div class="row">
              <!-- Start col -->
             <div class="col-lg-6">
              <img  src="{{asset($product['featured_photo'])}}" width="400" height="400">
              
            </div>
             <div class="col-lg-6">
              <h1>{{$product['name']}}</h1>
              <p>{{$product['description']}}</p>
             </div>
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