<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;

// Users: list (index), add (store), edit (update) and delete (destroy).
// The add, edit and delete forms open in Bootstrap modals on the index page.
class UserController extends Controller
{
    public function index()
    {
        return view('admin.users.index', [
            'users' => User::with('roles')->latest('id')->paginate(10),
            'roles' => Role::orderBy('name')->pluck('name'),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:users',
            'role' => 'required|exists:roles,name',
            'password' => 'required|string|min:8|confirmed',
        ]);

        // The model hashes the password (see casts() in User.php)
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],
        ]);
        $user->assignRole($data['role']);

        return back()->with('success', "User {$user->name} added.");
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            // The email must be unique, but this user may keep their own email
            'email' => ['required', 'email', 'max:255', Rule::unique('users')->ignore($user)],
            'role' => 'required|exists:roles,name',
            // Empty means "keep the current password"
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        // Stops an admin from locking themselves out.
        if ($user->is($request->user()) && ! $user->hasRole($data['role'])) {
            return back()->with('error', 'You cannot change your own role.');
        }

        $user->name = $data['name'];
        $user->email = $data['email'];
        if ($request->filled('password')) {
            $user->password = $data['password'];
        }
        $user->save();
        $user->syncRoles([$data['role']]);

        return back()->with('success', "User {$user->name} updated.");
    }

    public function destroy(Request $request, User $user)
    {
        if ($user->is($request->user())) {
            return back()->with('error', 'You cannot delete your own account.');
        }
        // Orders must keep their customer, so such a user cannot be deleted.
        if ($user->orders()->exists()) {
            return back()->with('error', "{$user->name} has orders and cannot be deleted.");
        }
        $user->delete();

        return back()->with('success', "User {$user->name} deleted.");
    }
}
