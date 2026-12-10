<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
       // $data['student']= Student::all();
    //    return "hello";
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
        return view ('./create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        
        //dd($request);
        $student = new Student;
        $student->create([
            'name'=> $request->name,
            'email'=> $request->email, 
            'phone'=> $request->phone, 
        
        ]);
        return back()->with('success'," successfully insert");
        //  return redirect('/student');
    }

    /**
     * Display the specified resource.
     */
    public function show(Student $student)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Student $student)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Student $student)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student)
    {
        //
    }
}
