<?php
namespace App\Http\Controllers\Admin;
use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Controller as InertiaController;
use Spatie\Permission\Models\Role;
class UserController extends InertiaController
{
public function index()
{
return view('admin.users.index', [
'users' => User::with('roles')->latest('id')->paginate(10),
'roles' => Role::pluck('name'),
]);
}
public function update(Request $request, User $user)
{
$data = $request->validate(['role' => 'required|exists:roles,name']);
// Stops an admin from locking themselves out.
if ($user->is($request->user())) {
return back()->with('error', 'You cannot change your own role.');
}
$user->syncRoles([$data['role']]);
return back()->with('success', 'Role updated.');
}
}