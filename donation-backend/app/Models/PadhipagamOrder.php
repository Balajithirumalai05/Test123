<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PadhipagamOrder extends Model
{
    protected $fillable = [
        'buyer_name',
        'email',
        'phone',
        'address',
        'items',
        'total_amount',
        'razorpay_order_id',
        'razorpay_payment_id',
        'razorpay_signature',
        'status',
        'order_type',
    ];

    protected $casts = [
        'items' => 'array',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
}
