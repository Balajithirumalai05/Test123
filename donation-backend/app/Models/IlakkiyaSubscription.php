<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IlakkiyaSubscription extends Model
{
    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];
    protected $fillable = [
        'plan_id',
        'donor_name',
        'email',
        'phone',
        'razorpay_subscription_id',
        'razorpay_payment_id',
        'status',
    ];

    public function plan()
    {
        return $this->belongsTo(IlakkiyaPlan::class, 'plan_id');
    }
}
