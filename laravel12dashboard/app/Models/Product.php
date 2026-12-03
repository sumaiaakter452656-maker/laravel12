<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
     protected $fillable = [
        'name',
        'description',
        'price',
        'quantity',
        'featured_photo'
    ];
   // protected $table = 'myproducts';--table name change hole

}
