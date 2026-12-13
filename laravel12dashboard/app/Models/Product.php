<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
   use HasFactory;

     protected $fillable = [
        'name',
        'description',
        'price',
        'quantity',
        'featured_photo',
        'category_id'
    ];
   // protected $table = 'myproducts';--table name change hole

}
