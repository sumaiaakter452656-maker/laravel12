<?php
namespace Database\Seeders;
use App\Models\Category;
use App\Models\Coupon;
use App\Models\ShippingMethod;
use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
class DatabaseSeeder extends Seeder
{
public function run(): void
{
// One login for each role. The password of each is "password".



foreach (['admin', 'staff', 'customer'] as $role) {
Role::firstOrCreate(['name' => $role]);
User::factory()->create([
'name' => ucfirst($role),
'email' => $role.'@example.com',
])->assignRole($role);
}
$catalog = [
'Stationery' => [['Notebook', 120], ['Pen set', 80], ['Geometry box', 220]],
'Bags' => [['School bag', 1450], ['Laptop bag', 1900]],
'Home' => [['Water bottle', 350], ['Desk lamp', 890]],
];
foreach ($catalog as $categoryName => $products) {
$category = Category::create(['name' => $categoryName]);
foreach ($products as [$name, $price]) {
$category->products()->create([
'name' => $name,
'description' => 'A good quality product for students.',
'price' => $price,
'stock' => 20,
]);
}
}
ShippingMethod::create(['name' => 'Inside Dhaka (1-2 days)', 'charge' => 60]);
ShippingMethod::create(['name' => 'Outside Dhaka (3-5 days)', 'charge' => 120]);
Coupon::create(['code' => 'SAVE10', 'type' => 'percent', 'value' => 10, 'min_order' =>
500]);
Coupon::create(['code' => 'FLAT50', 'type' => 'fixed', 'value' => 50, 'max_uses' =>
100]);
}
}