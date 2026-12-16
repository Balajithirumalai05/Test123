<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IlakkiyaDonation extends Model
{
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
    protected $fillable = [
        'donor_name',
        'email',
        'phone',
        'amount',
        'message',
        'razorpay_order_id',
        'razorpay_payment_id',
        'razorpay_signature',
        'status',
    ];
}
