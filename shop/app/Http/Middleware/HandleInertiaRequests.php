<?php
namespace App\Http\Middleware;
use App\Support\Cart;
use Illuminate\Http\Request;
use Inertia\Middleware;
class HandleInertiaRequests extends Middleware
{
protected $rootView = 'app';
public function share(Request $request): array
{
$user = $request->user();
return [
...parent::share($request),
'auth' => ['user' => $user ? [
'id' => $user->id,
'name' => $user->name,
'role' => $user->getRoleNames()->first(),
] : null],
'cartCount' => Cart::count(),


'message' => [
'success' => $request->session()->get('success'),
'error' => $request->session()->get('error'),
],
];
}
}