<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ShopSphere\PageController;

/*
|--------------------------------------------------------------------------
| ShopSphere frontend routes (GET pages only)
|--------------------------------------------------------------------------
| Mirrors resources/js/ShopSphere/lib/routes.js. Every page renders with demo
| data until your controllers pass real props (see README, "Going live").
| POST/PUT/PATCH/DELETE endpoints the frontend calls in 'server' mode are
| listed at the bottom as a checklist — implement them in your own controllers.
*/

Route::name('shopsphere.')->group(function () {
    // Storefront
    Route::get('/', [PageController::class, 'store'])->defaults('page', 'Home')->name('home');
    Route::get('/shop', [PageController::class, 'store'])->defaults('page', 'Shop')->name('shop');
    Route::get('/category/{category}', [PageController::class, 'store'])->defaults('page', 'Shop')->name('category');
    Route::get('/search', [PageController::class, 'store'])->defaults('page', 'Shop')->name('search');
    Route::get('/deals', [PageController::class, 'store'])->defaults('page', 'Deals')->name('deals');
    Route::get('/product/{slug}', [PageController::class, 'store'])->defaults('page', 'Product')->name('product');
    Route::get('/vendors', [PageController::class, 'store'])->defaults('page', 'Vendors')->name('vendors');
    Route::get('/store/{slug}', [PageController::class, 'store'])->defaults('page', 'VendorStore')->name('vendor');
    Route::get('/cart', [PageController::class, 'store'])->defaults('page', 'Cart')->name('cart');
    Route::get('/checkout', [PageController::class, 'store'])->defaults('page', 'Checkout')->name('checkout');
    Route::get('/checkout/success/{number}', [PageController::class, 'store'])->defaults('page', 'OrderSuccess')->name('checkout.success');
    Route::get('/wishlist', [PageController::class, 'store'])->defaults('page', 'Wishlist')->name('wishlist');
    Route::get('/compare', [PageController::class, 'store'])->defaults('page', 'Compare')->name('compare');
    Route::get('/track-order', [PageController::class, 'store'])->defaults('page', 'TrackOrder')->name('track');
    Route::get('/about', [PageController::class, 'store'])->defaults('page', 'About')->name('about');
    Route::get('/contact', [PageController::class, 'store'])->defaults('page', 'Contact')->name('contact');
    Route::get('/faq', [PageController::class, 'store'])->defaults('page', 'Faq')->name('faq');
    Route::get('/sell', [PageController::class, 'store'])->defaults('page', 'BecomeSeller')->name('sell');

    // Auth screens (if you use Breeze/Fortify, point their views at these pages instead)
    Route::middleware('guest')->group(function () {
        Route::get('/login', [PageController::class, 'auth'])->defaults('page', 'Login')->name('login');
        Route::get('/register', [PageController::class, 'auth'])->defaults('page', 'Register')->name('register');
        Route::get('/forgot-password', [PageController::class, 'auth'])->defaults('page', 'ForgotPassword')->name('password.request');
    });

    // Customer account
    Route::middleware('auth')->prefix('account')->name('account.')->group(function () {
        Route::get('/', [PageController::class, 'account'])->defaults('page', 'Dashboard')->name('dashboard');
        Route::get('/orders', [PageController::class, 'account'])->defaults('page', 'Orders')->name('orders');
        Route::get('/orders/{number}', [PageController::class, 'account'])->defaults('page', 'OrderDetail')->name('orders.show');
        Route::get('/addresses', [PageController::class, 'account'])->defaults('page', 'Addresses')->name('addresses');
        Route::get('/profile', [PageController::class, 'account'])->defaults('page', 'Profile')->name('profile');
    });

    // Vendor panel — add your own role middleware, e.g. ->middleware(['auth', 'role:vendor'])
    Route::middleware('auth')->prefix('vendor')->name('vendor.')->group(function () {
        Route::get('/', [PageController::class, 'vendor'])->defaults('page', 'Dashboard')->name('dashboard');
        Route::get('/products', [PageController::class, 'vendor'])->defaults('page', 'Products')->name('products');
        Route::get('/products/create', [PageController::class, 'vendor'])->defaults('page', 'ProductForm')->name('products.create');
        Route::get('/products/{id}/edit', [PageController::class, 'vendor'])->defaults('page', 'ProductForm')->name('products.edit');
        Route::get('/orders', [PageController::class, 'vendor'])->defaults('page', 'Orders')->name('orders');
        Route::get('/orders/{number}', [PageController::class, 'vendor'])->defaults('page', 'OrderDetail')->name('orders.show');
        Route::get('/earnings', [PageController::class, 'vendor'])->defaults('page', 'Earnings')->name('earnings');
        Route::get('/reviews', [PageController::class, 'vendor'])->defaults('page', 'Reviews')->name('reviews');
        Route::get('/settings', [PageController::class, 'vendor'])->defaults('page', 'Settings')->name('settings');
    });

    // Admin panel — add your own role middleware, e.g. ->middleware(['auth', 'role:admin'])
    Route::middleware('auth')->prefix('admin')->name('admin.')->group(function () {
        foreach (['' => 'Dashboard', 'orders' => 'Orders', 'products' => 'Products', 'vendors' => 'Vendors', 'customers' => 'Customers', 'categories' => 'Categories', 'payouts' => 'Payouts', 'coupons' => 'Coupons', 'settings' => 'Settings'] as $uri => $page) {
            Route::get('/' . $uri, [PageController::class, 'admin'])->defaults('page', $page)->name($uri === '' ? 'dashboard' : $uri);
        }
    });
    Route::fallback(fn () => \Inertia\Inertia::render('ShopSphere/Store/NotFound', ['status' => 404])->toResponse(request())->setStatusCode(404));
});

/*
| Endpoints the frontend calls when config.mode === 'server' (implement these):
|
|   POST   /login, /register, /logout, /forgot-password
|   POST   /checkout                       (items[], address, shipping, payment, coupon)
|   POST   /contact, /newsletter, /sell, /track-order
|   POST   /product/{id}/reviews
|   POST   /account/orders/{number}/return
|   PATCH  /orders/{number}                (status, tracking)
|   POST   /vendor/products  PUT /vendor/products/{id}  DELETE /vendor/products/{id}
|   POST   /vendor/payouts, /vendor/settings, /vendor/reviews/{id}/reply
|   PATCH  /admin/products/{id}, /admin/vendors/{id}, /admin/customers/{id}
|   POST   /admin/vendor-applications/{id}, /admin/categories, /admin/coupons, /admin/payouts, /admin/settings
|   POST   /user/profile, /user/password, /user/notifications   DELETE /user
*/
