<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class IlakkiyaNomination extends Model
{
    protected $fillable = [
        'name', 'phone', 'email', 'division', 'field',
        'achievement', 'photo', 'document',
        'self_nomination', 'nominated_by', 'status', 'admin_notes',
    ];

    protected $casts = [
        'self_nomination' => 'boolean',
    ];
}
