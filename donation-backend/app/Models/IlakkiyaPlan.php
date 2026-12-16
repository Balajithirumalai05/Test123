<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IlakkiyaPlan extends Model
{
    protected $guarded = [];

    public function subscriptions()
    {
        return $this->hasMany(IlakkiyaSubscription::class, 'plan_id');
    }
}
