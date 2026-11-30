<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="{{ asset('asset/style.css') }}">
</head>
<body class="student-page">
    <main class="page-container">
        <h1>Edit Student</h1>
        <form class="student-form" action="{{ url('student/update',$data['id'])}}" method="post">
            @csrf
            <input type="text" name="name" value="{{$data['name']}}" placeholder="Enter Your Name"><br><br>
            <input type="text" name="email" value="{{$data['email']}}" placeholder="Enter Your Email"><br><br>
            Gender <br>
            <input type="radio" name="gender" value="male" {{$data['gender']=="male"?"checked": ""}}>Male
            <input type="radio" name="gender" value="female" {{$data['gender']=="female"?"checked": ""}}>Female
            <br><br>
            <textarea name="address" placeholder="Enter Your Address"></textarea><br><br>
            <input class="button" type="submit" name="submit" value="update">
        </form>
    </div>
</body>
</html>