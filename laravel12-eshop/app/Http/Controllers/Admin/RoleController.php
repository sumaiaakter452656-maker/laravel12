<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\Permissions;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public function index()
    {
        return view('admin.roles.index', [
            'roles' => Role::with('permissions')->withCount('users')->orderBy('name')->get(),
            'permissions' => Permissions::LIST,
            'locked' => Permissions::LOCKED_ROLES,
        ]);
    }

    public function store(Request $request)
    {
        $request->merge(['name' => strtolower(trim((string) $request->name))]);
        $data = $request->validate([
            // Small letters, numbers, spaces, - and _ only
            'name' => ['required', 'string', 'max:50', 'regex:/^[a-z0-9 _-]+$/', 'unique:roles,name'],
            ...$this->permissionRules(),
        ]);

        Role::create(['name' => $data['name']])
            ->syncPermissions($data['permissions'] ?? []);

        return back()->with('success', "Role \"{$data['name']}\" added.");
    }

    // Changes which features a role can use
    public function update(Request $request, Role $role)
    {
        if (in_array($role->name, Permissions::LOCKED_ROLES, true)) {
            return back()->with('error', "The {$role->name} role cannot be changed.");
        }
        $data = $request->validate($this->permissionRules());

        $role->syncPermissions($data['permissions'] ?? []);

        return back()->with('success', "Role \"{$role->name}\" updated.");
    }

    public function destroy(Role $role)
    {
        if (in_array($role->name, Permissions::LOCKED_ROLES, true)) {
            return back()->with('error', "The {$role->name} role cannot be deleted.");
        }
        if ($role->users()->exists()) {
            return back()->with('error', 'Give its users another role first.');
        }
        $role->delete();

        return back()->with('success', 'Role deleted.');
    }

    private function permissionRules(): array
    {
        return [
            'permissions' => 'nullable|array',
            'permissions.*' => ['string', Rule::in(Permissions::names())],
        ];
    }
}
