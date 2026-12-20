<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// 10) vendor_orders — ekta order-er moddhe protiti dokaner alada parcel / sub-order.
// Seller nijer ongsho accept -> ship -> deliver kore; commission ekhane hisab hoy.
return new class extends Migration {
    public function up(): void
    {
        Schema::create('vendor_orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->foreignId('vendor_id')->constrained()->restrictOnDelete();
            $table->decimal('subtotal', 12, 2);
            $table->decimal('shipping', 12, 2)->default(0);
            $table->decimal('commission', 12, 2)->default(0);
            $table->decimal('vendor_earning', 12, 2)->default(0); // subtotal - commission
            $table->enum('status', ['pending', 'processing', 'shipped', 'out_for_delivery', 'delivered', 'cancelled', 'returned'])->default('pending');
            $table->string('carrier')->nullable();
            $table->string('tracking_number')->nullable();
            $table->timestamp('shipped_at')->nullable();
            $table->timestamp('delivered_at')->nullable();
            $table->foreignId('payout_id')->nullable(); // constraint added in payouts migration
            $table->timestamps();
            $table->unique(['order_id', 'vendor_id']);
            $table->index(['vendor_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vendor_orders');
    }
};
