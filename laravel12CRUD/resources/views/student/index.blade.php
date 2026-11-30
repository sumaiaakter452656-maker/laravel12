<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title> {{$title}}</title>
    <link rel="stylesheet" href="{{ asset('asset/style.css') }}">
</head>
<body class="student-page">
    <main class="page-container">
        <header class="page-header">
            <h1>Students</h1>
            <a class="button" href="{{route('students.create')}}">New student</a>
        </header>
        <div class="table-wrap">
    <table class="student-table">
        <thead>
        <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Gender</th>
        <th>Action</th>
        </tr>
        </thead>
        @foreach($students as $student)
        <tr>
            <td>{{$student->id}}</td>
            <td>{{$student->name}}</td>
            <td>{{$student->email}}</td>
            <td>{{$student->gender}}</td>
            <td><a href="{{route('student.edit', $student->id)}}">Edit</a>
                
              
            <form action="{{route('student.delete', $student->id)}}" method="post">
               @csrf
            <button type="submit"> Delete</button> 
            </form> 
        </td>
        </tr>
        @endforeach
    </table>
        </div>
    </main>
</body>
</html>