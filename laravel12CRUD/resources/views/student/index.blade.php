<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title> {{$title}}</title>
</head>
<body>
    <a href="{{route('students.create')}}">new student</a>
    <h1>Student </h1>
    <table border="1">
        <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Gender</th>
        </tr>
        @foreach($students as $student)
        <tr>
            <td>{{$student->id}}</td>
            <td>{{$student->name}}</td>
            <td>{{$student->email}}</td>
            <td>{{$student->gender}}</td>
        </tr>
        @endforeach
    </table>
</body>
</html>