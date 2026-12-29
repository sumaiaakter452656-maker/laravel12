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
                {{-- Each link shows only for users whose role has that permission --}}
                <a href="{{ route('admin.dashboard') }}" @class([
                    'nav-link text-white',
                    'active' => request()->routeIs('admin.dashboard'),
                ])>
                    <i class="bi bi-speedometer2"></i> Dashboard
                </a>
                @can('view reports')
                    <a href="{{ route('admin.reports.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.reports.*'),
                    ])>
                        <i class="bi bi-bar-chart"></i> Reports
                    </a>
                @endcan
                @can('deliver orders')
                    <a href="{{ route('admin.deliveries.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.deliveries.*'),
                    ])>
                        <i class="bi bi-bicycle"></i> My deliveries
                    </a>
                @endcan
                @can('manage products')
                    <a href="{{ route('admin.products.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.products.*'),
                    ])>
                        <i class="bi bi-box"></i> Products
                    </a>
                @endcan
                @can('manage orders')
                    <a href="{{ route('admin.orders.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.orders.*'),
                    ])>
                        <i class="bi bi-receipt"></i> Orders
                    </a>
                @endcan
                @can('manage delivery')
                    <a href="{{ route('admin.delivery-slots.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.delivery-slots.*'),
                    ])>
                        <i class="bi bi-clock"></i> Delivery times
                    </a>
                @endcan
                @can('manage categories')
                    <a href="{{ route('admin.categories.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.categories.*'),
                    ])>
                        <i class="bi bi-tags"></i> Categories
                    </a>
                @endcan
                @can('manage coupons')
                    <a href="{{ route('admin.coupons.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.coupons.*'),
                    ])>
                        <i class="bi bi-ticket-perforated"></i> Coupons
                    </a>
                @endcan
                @can('manage shipping')
                    <a href="{{ route('admin.shipping.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.shipping.*'),
                    ])>
                        <i class="bi bi-truck"></i> Shipping
                    </a>
                @endcan
                @can('manage users')
                    <a href="{{ route('admin.users.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.users.*'),
                    ])>
                        <i class="bi bi-people"></i> Users
                    </a>
                @endcan
                @can('manage roles')
                    <a href="{{ route('admin.roles.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.roles.*'),
                    ])>
                        <i class="bi bi-shield-lock"></i> Roles
                    </a>
                @endcan
                @can('manage posts')
                    <a href="{{ route('admin.posts.index') }}" @class([
                        'nav-link text-white',
                        'active' => request()->routeIs('admin.posts.*'),
                    ])>
                        <i class="bi bi-shield-lock"></i> Post
                    </a>
                @endcan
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