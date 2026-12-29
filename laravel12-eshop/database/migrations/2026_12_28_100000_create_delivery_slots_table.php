<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // A delivery time that customers can choose, such as 5 Jan, 10:00 to 13:00
        Schema::create('delivery_slots', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->time('start_time');
            $table->time('end_time');
            $table->unsignedSmallInteger('capacity'); // how many orders it can take
            $table->timestamps();
            $table->unique(['date', 'start_time']);
        });

        // Each order gets a delivery time and, later, a delivery person.
        // Both are nullable, because older orders have neither.
        Schema::table('orders', function (Blueprint $table) {
            $table->foreignId('delivery_slot_id')->nullable()->after('shipping_charge')
                ->constrained()->nullOnDelete();
            $table->foreignId('delivery_user_id')->nullable()->after('delivery_slot_id')
                ->constrained('users')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            $table->dropConstrainedForeignId('delivery_user_id');
            $table->dropConstrainedForeignId('delivery_slot_id');
        });
        Schema::dropIfExists('delivery_slots');
    }
};
