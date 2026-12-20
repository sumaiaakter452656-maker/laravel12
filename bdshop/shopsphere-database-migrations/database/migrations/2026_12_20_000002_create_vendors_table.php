<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// 2) vendors — protiti dokan (store). status='pending' mane seller application review-e ache
return new class extends Migration {
    public function up(): void
    {
        Schema::create('vendors', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('slug')->unique();
            $table->string('tagline')->nullable();
            $table->text('about')->nullable();
            $table->string('email');
            $table->string('phone', 30)->nullable();
            $table->string('city')->nullable();
            $table->string('logo')->nullable();
            $table->string('cover')->nullable();
            $table->string('brand_color', 7)->default('#2457ff');
            $table->decimal('commission_rate', 5, 4)->default(0.1000); // 0.1000 = 10%
            $table->string('ships_in', 30)->default('2–4 days');
            $table->text('return_policy')->nullable();
            $table->enum('payout_method', ['bank', 'paypal'])->default('bank');
            $table->json('payout_details')->nullable(); // provider account id / masked info only
            $table->decimal('rating', 3, 2)->default(0);
            $table->unsignedInteger('reviews_count')->default(0);
            $table->unsignedInteger('followers_count')->default(0);
            $table->boolean('verified')->default(false);
            $table->boolean('vacation_mode')->default(false);
            $table->enum('status', ['pending', 'active', 'suspended', 'rejected'])->default('pending');
            $table->timestamp('approved_at')->nullable();
            $table->timestamps();
            $table->softDeletes();
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('vendors');
    }
};
