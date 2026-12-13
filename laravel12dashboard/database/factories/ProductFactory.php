<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name'=>fake()->name(),
            'description'=>fake()->paragraph(1),
            'featured_photo'=>'backend/product_featured_photo/nophoto.png',
            'price'=>fake()->randomFloat(2,50,5000),
            'quantity'=>fake()->numberBetween(5,500),
            'category_id'=>fake()->numberBetween(1,30)
        ];
    }
}
