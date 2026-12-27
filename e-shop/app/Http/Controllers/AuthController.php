<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Controller;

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
if ($request->user()->hasAnyRole(['admin', 'staff'])) {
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
