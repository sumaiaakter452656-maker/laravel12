<?php

use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/student',[StudentController::class,'index']);

Route::get('/student/create',[StudentController::class,'create'])->name('students.create');
Route::post('/student/store',[StudentController::class,'store'])->name('student.store');
Route::post('/student/destroy/{id}',[StudentController::class,'destroy'])->name('student.delete');

Route::post('/student/update/{id}',[StudentController::class,'update'])->name('student.update');
Route::get('/student/edit/{id}',[StudentController::class,'edit'])->name('student.edit');
