<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = ['tran_id', 'amount', 'status', 'val_id'];
    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
