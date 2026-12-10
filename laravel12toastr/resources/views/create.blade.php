<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
   


    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/2.1.4/toastr.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/toastr.js/2.1.4/toastr.css" />
</head>
<body class="student-page">
    <main class="page-container">
        <h1>New Student</h1>
        <form class="student-form" action="{{ route('students.store') }}" method="post" >
            @csrf
            <input type="text" name="name" placeholder="Enter Your Name"><br><br>
            <input type="text" name="email" placeholder="Enter Your Email"><br><br>
            <input type="text" name="phone" placeholder="Enter Your phone"><br><br>
           
            <input class="button" type="submit" name="submit" value="Submit">
            @if(session('success'))
        </form>
        <!-- <script>
            toastr.success("{{session('success')}}")
        </script> -->

        @endif
    </div>
    @include("notifications")
</body>
</html>