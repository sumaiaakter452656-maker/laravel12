@extends('layouts.auth')
@section('title', 'Login')
@section('content')
<form method="POST" action="/login">
    @csrf
    <div class="mb-3">
        <label class="form-label" for="email">Email</label>
        <input class="form-control" id="email" type="email" name="email" value="{{ old('email')
}}" required>
    </div>
    <div class="mb-3">
        <label class="form-label" for="password">Password</label>
        <input class="form-control" id="password" type="password" name="password" required>
    </div>
    <button class="btn btn-primary w-100">Login</button>
</form>
<p class="text-center mt-3 mb-0">New here? <a href="/register">Create an account</a></p>
@endsection