<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('producets') && ! Schema::hasTable('products')) {
            Schema::rename('producets', 'products');
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('products') && ! Schema::hasTable('producets')) {
            Schema::rename('products', 'producets');
        }
    }
};
