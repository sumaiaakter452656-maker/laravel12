<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Coupon extends Model
{
    protected $fillable = [
        'code',
        'type',
        'value',
        'min_order',
        'max_uses',
        'expires_at',
        'is_active',
    ];
    protected function casts(): array
    {
        return ['expires_at' => 'date', 'is_active' => 'boolean'];
    }
    // Returns the reason the coupon cannot be used, or null if it is fine.
    public function problem(float $subtotal): ?string
    {
        return match (true) {
            ! $this->is_active => 'This coupon is not active.',
            $this->expires_at && $this->expires_at->endOfDay()->isPast() => 'This coupon has expired.',

            $this->max_uses !== null && $this->used_count >= $this->max_uses => 'This coupon has been used up.',

            $subtotal < $this->min_order => "This coupon needs an order of ৳{$this->min_order} or more.",

            default => null,
        };
    }
    public function discountFor(float $subtotal): float
    {
        $discount = $this->type === 'percent'
            ? $subtotal * $this->value / 100
            : $this->value;
        return round(min($discount, $subtotal), 2); // never more than the subtotal
    }
}
