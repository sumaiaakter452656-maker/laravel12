<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>@yield('title') - Admin</title>
@vite(['resources/css/app.css', 'resources/js/admin.js'])
</head>
<body>
<div class="d-flex">
<aside class="admin-sidebar bg-dark text-white p-3 flex-shrink-0">
<h1 class="h5 mb-4">My Shop Admin</h1>
<nav class="nav nav-pills flex-column">



<a class="nav-link text-white {{ request()->routeIs('admin.dashboard') ? 'active' :

'' }}"

href="{{ route('admin.dashboard') }}"><i class="bi bi-speedometer2"></i>

Dashboard</a>

<a class="nav-link text-white {{ request()->routeIs('admin.products.*') ? 'active' :

'' }}"

href="{{ route('admin.products.index') }}"><i class="bi bi-box"></i> Products</a>
<a class="nav-link text-white {{ request()->routeIs('admin.orders.*') ? 'active' : ''

}}"

href="{{ route('admin.orders.index') }}"><i class="bi bi-receipt"></i> Orders</a>
@role('admin')
<a class="nav-link text-white {{ request()->routeIs('admin.categories.*') ?

'active' : '' }}"

href="{{ route('admin.categories.index') }}"><i class="bi bi-tags"></i>

Categories</a>

<a class="nav-link text-white {{ request()->routeIs('admin.coupons.*') ? 'active'

: '' }}"

href="{{ route('admin.coupons.index') }}"><i class="bi bi-ticket-perforated">

</i> Coupons</a>

<a class="nav-link text-white {{ request()->routeIs('admin.shipping.*') ?

'active' : '' }}"

href="{{ route('admin.shipping.index') }}"><i class="bi bi-truck"></i>

Shipping</a>

<a class="nav-link text-white {{ request()->routeIs('admin.users.*') ? 'active' :

'' }}"

href="{{ route('admin.users.index') }}"><i class="bi bi-people"></i> Users</a>
@endrole
</nav>
</aside>
<div class="flex-grow-1">
<header class="d-flex justify-content-between align-items-center border-bottom p-3">
<h2 class="h5 mb-0">@yield('title')</h2>
<form method="POST" action="{{ route('logout') }}">
@csrf
{{ auth()->user()->name }}
<button class="btn btn-sm btn-outline-secondary ms-2">Logout</button>
</form>
</header>
<main class="p-4">
@if (session('success'))
<div class="alert alert-success">{{ session('success') }}</div>
@endif
@if (session('error'))
<div class="alert alert-danger">{{ session('error') }}</div>
@endif
@if ($errors->any())
<div class="alert alert-danger">{{ $errors->first() }}</div>
@endif
@yield('content')
</main>
</div>
</div>
</body>
</html>