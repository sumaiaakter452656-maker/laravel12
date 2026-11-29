<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return "hello";
});
// Route::get('/students', function () {
//     return "Hello student";
// });
// Route::get('/students/{id}/{name?}', function ($id, $name = 'Guest') {
//     return "Hello Student with id" .$id ."". $name ;
// });
Route::get('/Home', function () {
    return view ('home');
});
Route::get('/students',[StudentController::class,'index']) ;
Route::get('/students/{id}',[StudentController::class,'view']) ;
Route::get('/students/{id}',[StudentController::class,'view'])->name('view') ;