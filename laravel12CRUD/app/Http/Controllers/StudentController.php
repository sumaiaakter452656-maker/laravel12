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
    //     $data['title'] = "Student.index";
    //     return view('student/index', $data);

        // $title = "Student.index";
        // return view('student/index', compact('title'));
        
         $data['students'] = Student::all();
         $data['title'] = "Student list";
        // dd($data);
         return view('student/index', $data);

    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('student.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //dd($request);
        $student = new Student;
        $student->create(['name'=> $request->name,
                 'email'=> $request->email, 
                 'gender'=> $request->gender, 
        
        ]);
        //$student =
       // $student->save();
        return redirect('/student');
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
    public function edit(Student $student, $id)
    {
       
       $data= $student->find($id);
        return view('student.edit',compact('data'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Student $student, $id)
    { 
          $std = $student->find($id);
        $data=['name'=> $request->name,
                 'email'=> $request->email, 
                 'gender'=> $request->gender, 
        ];
        $std->update($data);
        return redirect('/student'); 
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student , $id)
    {
        $student = Student::find($id);
        $student->delete($id);
        //dd($id);
        return redirect("/student");
    }
}
