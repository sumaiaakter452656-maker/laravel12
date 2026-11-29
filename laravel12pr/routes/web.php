<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('welcome');
// });

Route::get('/', function () {
    return view('Home');
});
Route::get('/About', function () {
    return view('About');
});
Route::get('/contact', function () {
    return view('contact');
});

Route::get('/students',[StudentController::class, 'index']);
Route::get('/students/create',[StudentController::class, 'create']);

