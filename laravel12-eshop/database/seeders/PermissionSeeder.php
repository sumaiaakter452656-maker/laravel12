<?php

namespace Database\Seeders;

use App\Support\Permissions;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

// Safe to run again: it only adds what is missing and never deletes data.
// Run on an existing database with: php artisan db:seed --class=PermissionSeeder
class PermissionSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        foreach (Permissions::names() as $name) {
            Permission::firstOrCreate(['name' => $name]);
        }

        foreach (['admin', 'staff', 'customer', 'delivery'] as $name) {
            Role::firstOrCreate(['name' => $name]);
        }

        // Admin can do everything.
        Role::findByName('admin')->syncPermissions(Permissions::names());

        // Staff start with products and orders, as before. Later changes on the
        // Roles page are kept, because this only runs while staff have none.
        $staff = Role::findByName('staff');
        if ($staff->permissions()->doesntExist()) {
            $staff->syncPermissions(['manage products', 'manage orders']);
        }

        // Delivery people see only their own deliveries (chapter 14)
        $delivery = Role::findByName('delivery');
        if ($delivery->permissions()->doesntExist()) {
            $delivery->syncPermissions(['deliver orders']);
        }
    }
}
