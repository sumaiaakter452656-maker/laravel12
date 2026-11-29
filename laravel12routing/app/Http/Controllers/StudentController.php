<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function index (){
        return "data coming from controller via index method";
    }
        public function view ($id){
        return "data with parameter id is $id";
    }

}
