<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// 14) payouts — seller-ke taka pathano. Kon kon vendor_order ei payout-e geche ta vendor_orders.payout_id-e
return new class extends Migration {
    public function up(): void
    {
        Schema::create('payouts', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 30)->unique(); // PO-1001
            $table->foreignId('vendor_id')->constrained()->restrictOnDelete();
            $table->decimal('amount', 12, 2);
            $table->enum('method', ['bank', 'paypal']);
            $table->enum('status', ['pending', 'scheduled', 'completed', 'failed'])->default('pending');
            $table->string('transaction_id')->nullable();
            $table->text('note')->nullable();
            $table->foreignId('processed_by')->nullable()->constrained('users')->nullOnDelete(); // admin
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
            $table->index(['vendor_id', 'status']);
        });

        Schema::table('vendor_orders', function (Blueprint $table) {
            $table->foreign('payout_id')->references('id')->on('payouts')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('vendor_orders', function (Blueprint $table) {
            $table->dropForeign(['payout_id']);
        });
        Schema::dropIfExists('payouts');
    }
};
