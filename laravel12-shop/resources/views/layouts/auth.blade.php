<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title') - My Shop</title>
    @vite('resources/css/app.css')
</head>

<body class="bg-light">
    <main class="container py-5" style="max-width: 440px">
        <h1 class="h3 text-center mb-4"><a href="/" class="text-decoration-none">My Shop</a></h1>
        <div class="card shadow-sm">
            <div class="card-body p-4">
                <h2 class="h5 mb-3">@yield('title')</h2>
                @if ($errors->any())
                <div class="alert alert-danger">{{ $errors->first() }}</div>
                @endif
                @yield('content')
            </div>
        </div>
    </main>
</body>

</html>