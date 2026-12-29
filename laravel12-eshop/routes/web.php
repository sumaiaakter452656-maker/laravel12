<?php
use App\Http\Controllers\Admin;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\CouponController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ShopController;
use App\Support\Permissions;
use Illuminate\Support\Facades\Route;
// ---------- React: open to everyone ----------
Route::get('/', [ShopController::class, 'index'])->name('home');
Route::get('/products/{product}', [ShopController::class, 'show'])->name('products.show');
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart/{product}', [CartController::class, 'store'])->name('cart.store');
Route::patch('/cart/{product}', [CartController::class, 'update'])->name('cart.update');
Route::delete('/cart/{product}', [CartController::class, 'destroy'])->name('cart.destroy');
Route::post('/coupon', [CouponController::class, 'store'])->name('coupon.store');
Route::delete('/coupon', [CouponController::class, 'destroy'])->name('coupon.destroy');
// ---------- React: customers only ----------
Route::middleware(['auth', 'role:customer'])->group(function () {
Route::get('/checkout', [CheckoutController::class, 'create'])->name('checkout.create');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');
Route::get('/my-orders', [OrderController::class, 'index'])->name('orders.index');
Route::get('/my-orders/{order}', [OrderController::class, 'show'])->name('orders.show');
Route::post('/my-orders/{order}/pay', [CheckoutController::class, 'pay'])->name('orders.pay');
});
// ---------- SSLCommerz calls these: no session, login or CSRF ----------
Route::withoutMiddleware('web')->group(function () {
Route::post('/payment/return', [PaymentController::class, 'return'])->name('payment.return');
Route::post('/payment/ipn', [PaymentController::class, 'ipn'])->name('payment.ipn');
});
// ---------- Blade: login and register ----------
Route::middleware('guest')->group(function () {
Route::view('/login', 'auth.login')->name('login');
Route::view('/register', 'auth.register')->name('register');
Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:5,1');
Route::post('/register', [AuthController::class, 'register']);
});
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth')->name('logout');
// ---------- Blade: admin panel ----------
// A user with at least one admin permission may open the panel.
// Each page then checks its own permission. Roles are managed on /admin/roles.
Route::prefix('admin')->name('admin.')->middleware(['auth', Permissions::any()])
    ->group(function () {
        Route::get('/', [Admin\DashboardController::class, 'index'])->name('dashboard');

        Route::resource('products', Admin\ProductController::class)
            ->only('index', 'store', 'update', 'destroy')
            ->middleware('permission:manage products');
        Route::resource('orders', Admin\OrderController::class)
            ->only('index', 'show', 'update')
            ->middleware('permission:manage orders');
        Route::resource('categories', Admin\CategoryController::class)
            ->only('index', 'store', 'destroy')
            ->middleware('permission:manage categories');
        Route::resource('coupons', Admin\CouponController::class)
            ->only('index', 'store', 'update', 'destroy')
            ->middleware('permission:manage coupons');
        Route::resource('shipping', Admin\ShippingController::class)
            ->only('index', 'store', 'update')
            ->middleware('permission:manage shipping');
        Route::resource('users', Admin\UserController::class)
            ->only('index', 'store', 'update', 'destroy')
            ->middleware('permission:manage users');
        Route::resource('roles', Admin\RoleController::class)
            ->only('index', 'store', 'update', 'destroy')
            ->middleware('permission:manage roles');
        Route::resource('posts', Admin\PostController::class)
            ->only('index', 'store', 'update', 'destroy')
            ->middleware('permission:manage posts');

        // Delivery times, delivery staff and reports
        Route::resource('delivery-slots', Admin\DeliverySlotController::class)
            ->only('index', 'store', 'destroy')
            ->middleware('permission:manage delivery');
        Route::put('orders/{order}/delivery', [Admin\DeliveryController::class, 'assign'])
            ->name('orders.assign')->middleware('permission:manage delivery');
        Route::get('my-deliveries', [Admin\DeliveryController::class, 'index'])
            ->name('deliveries.index')->middleware('permission:deliver orders');
        Route::put('my-deliveries/{order}', [Admin\DeliveryController::class, 'update'])
            ->name('deliveries.update')->middleware('permission:deliver orders');
        Route::get('reports', [Admin\ReportController::class, 'index'])
            ->name('reports.index')->middleware('permission:view reports');
    });
