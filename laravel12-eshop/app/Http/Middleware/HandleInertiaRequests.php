<?php

namespace App\Http\Middleware;

use App\Support\Cart;
use App\Support\Permissions;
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
                // true when the user's role has at least one admin feature
                'canAdmin' => $user->hasAnyPermission(Permissions::names()),
            ] : null],
            'cartCount' => Cart::count(),

            'message' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
        ];
    }
}
