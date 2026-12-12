<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
   <div>
    <a href="{{ route('students.index') }}"></a>
    @session("success")
    <p>{{ $value }}</p>
    @endsession

    <form action="{{ route('students.store')}}" method="post">
        @csrf
        <input type="text" name="name" placeholder="enter your name">
        @error('name')
        <p>{{ $message }}</p>
        @enderror
        <input type="text" name="email" placeholder="enter your email">
        <input type="text" name="phone" placeholder="enter your phone">
        <button type="submit" name="submit"></button>
    </form>
   </div> 
</body>
</html>