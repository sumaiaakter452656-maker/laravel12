<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    public const STATUSES = ['pending', 'processing', 'delivered', 'cancelled'];
    protected $fillable = [
        'user_id',
        'name',
        'phone',
        'address',
        'city',
        'postcode',
        'subtotal',
        'coupon_code',
        'discount',
        'shipping_name',
        'shipping_charge',
        'total',
        'payment_method',
        'payment_status',
        'status',
        'delivery_slot_id',
        'delivery_user_id',
    ];
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
    public function deliverySlot()
    {
        return $this->belongsTo(DeliverySlot::class);
    }
    // The user who takes the order to the customer
    public function deliveryUser()
    {
        return $this->belongsTo(User::class, 'delivery_user_id');
    }
    public function canPayOnline(): bool
    {
        return $this->payment_method === 'online'
            && $this->payment_status === 'unpaid'
            && $this->status !== 'cancelled';
    }
}
