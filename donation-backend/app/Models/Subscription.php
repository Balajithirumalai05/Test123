<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    protected $fillable = [
        'plan_id',
        'donor_name',
        'email',
        'phone',
        'razorpay_subscription_id',
        'razorpay_payment_id',
        'status'
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Relationship: Subscription belongs to a Donation Plan
     */
    public function plan()
    {
        return $this->belongsTo(\App\Models\Plan::class, 'plan_id');
    }
}
