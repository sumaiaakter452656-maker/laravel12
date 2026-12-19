<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('frontand.home');
});

Route::get('/dashboard', function () {
    //return view('backend.layouts.app');
    return view('backend.dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');


Route::get('/sample ', function () {
    //return view('backend.layouts.app');
    return view('backend.layouts.sample');
})->middleware(['auth', 'verified'])->name('sample');



Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::resource('/products', ProductController::class)->middleware(['auth', 'verified']);
Route::resource('/category', CategoryController::class)->middleware(['auth', 'verified']);

require __DIR__.'/auth.php';
