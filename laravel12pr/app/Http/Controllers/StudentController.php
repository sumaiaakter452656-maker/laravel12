<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StudentController extends Controller
{
    //
    public function index()
    {
        //echo "hello";
          return view('students');
    }
        public function create()
    {
      
          return view('addstudents');
    }
}
