<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ config('app.name', 'Laravel') }}</title>
    <link rel="stylesheet" href="{{ asset('css/style.css') }}">
</head>
<body>
    <header>
        <a class="brand" href="{{ url('/') }}">{{ config('app.name', 'Laravel') }}</a>
        @auth
            <a class="login-link" href="{{ route('dashboard') }}">Go to dashboard</a>
        @else
            <a class="login-link" href="{{ route('login') }}">Log in</a>
        @endauth
    </header>

    <main>
        <section class="hero">
            <p class="eyebrow">Your workspace</p>
            <h1>Welcome</h1>
            <p class="description">Sign in to access your dashboard and manage your account.</p>
            @guest
                <a class="login-link" href="{{ route('login') }}">Log in to your dashboard</a>
            @endguest
        </section>
    </main>
</body>
</html>