<?php

namespace App\Support;

// Every admin feature has one permission. A role gets the features that are ticked for it.
class Permissions
{
    public const LIST = [
        'manage products' => 'Products',
        'manage orders' => 'Orders',
        'manage categories' => 'Categories',
        'manage coupons' => 'Coupons',
        'manage shipping' => 'Shipping methods',
        'manage users' => 'Users',
        'manage roles' => 'Roles and permissions',
        'manage posts' => 'Posts',
        'manage delivery' => 'Delivery times and staff',
        'deliver orders' => 'My deliveries',
        'view reports' => 'Reports',
    ];

    // These roles cannot be changed or deleted: admin always has every permission,
    // and customer never has any (registration and checkout depend on it).
    public const LOCKED_ROLES = ['admin', 'customer'];

    public static function names(): array
    {
        return array_keys(self::LIST);
    }

    // For route middleware: "permission:a|b|c" lets in a user who has any one of them.
    public static function any(): string
    {
        return 'permission:'.implode('|', self::names());
    }
}
