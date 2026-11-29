<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/student',[StudentController::class,'index']);
Route::get('/student/create',[StudentController::class,'create'])->name ('students.create');
Route::post('/student/store',[StudentController::class,'store'])->name ('student.store');