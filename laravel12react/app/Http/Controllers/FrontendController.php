<?php

namespace App\Http\Controllers;

use App\Models\student;


use Illuminate\Http\Request;
use Inertia\Inertia;

class FrontendController extends Controller
{
    public function home()
    {
        $data['students'] = student::all();
        $data['title'] = "Home Page";
        $data['msg'] = "Welcome to Home Page from controller";
        $data['pithas'] = ['vapa pitha', 'chomchom', 'patishapta',  'puli pitha'];
         return Inertia::render('Home', $data);
    }
}
