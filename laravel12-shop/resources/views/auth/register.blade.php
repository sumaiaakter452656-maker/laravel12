@extends('layouts.auth')
@section('title', 'Register')
@section('content')
<form method="POST" action="/register">
    @csrf
    <div class="mb-3">
        <label class="form-label" for="name">Name</label>
        <input class="form-control" id="name" name="name" value="{{ old('name') }}" required>
    </div>
    <div class="mb-3">
        <label class="form-label" for="email">Email</label>
        <input class="form-control" id="email" type="email" name="email" value="{{ old('email')
}}" required>
    </div>
    <div class="mb-3">
        <label class="form-label" for="password">Password (8 or more characters)</label>
        <input class="form-control" id="password" type="password" name="password" required>
    </div>
    <div class="mb-3">
        <label class="form-label" for="password_confirmation">Confirm password</label>
        <input class="form-control" id="password_confirmation" type="password"
            name="password_confirmation" required>
    </div>
    <button class="btn btn-primary w-100">Register</button>
</form>
<p class="text-center mt-3 mb-0">Have an account? <a href="/login">Login</a></p>
@endsection