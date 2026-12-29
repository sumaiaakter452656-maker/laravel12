<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Support\Permissions;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);
        $user = User::create($data); // the model hashes the password
        $user->assignRole('customer');
        Auth::login($user);
        $request->session()->regenerate();
        return redirect()->intended('/');
    }
    public function login(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);
        if (! Auth::attempt($data)) {
            return back()
                ->withErrors(['email' => 'Wrong email or password.'])
                ->onlyInput('email');
        }
        $request->session()->regenerate();
        // Anyone whose role has an admin feature goes to the admin panel
        if ($request->user()->hasAnyPermission(Permissions::names())) {
            return redirect('/admin');
        }
        return redirect()->intended('/');
    }
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect('/');
    }
}
