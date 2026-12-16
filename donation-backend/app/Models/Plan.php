<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    protected $fillable = [
        'name',
        'amount',
        'description',
        'razorpay_plan_id',
        'is_active',
    ];

    /**
     * Relationship: Plan has many Subscriptions
     */
    public function subscriptions()
    {
        return $this->hasMany(\App\Models\Subscription::class, 'plan_id');
    }
}
