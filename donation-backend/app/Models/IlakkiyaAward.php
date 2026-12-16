<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class IlakkiyaAward extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $casts = [
        'photos' => 'array',
        'video' => 'array',
    ];
}
