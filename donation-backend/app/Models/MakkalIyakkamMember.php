<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MakkalIyakkamMember extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'gender',
        'dob',
        'age',
        'phone',
        'whatsapp',
        'email',
        'full_address',
        'city',
        'district',
        'state',
        'education',
        'join_type',
        'occupation',
        'who_are_you',
        'contribution_areas',
        'how_heard',
        'reason',
        'pledge_accepted',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'who_are_you'        => 'array',
        'contribution_areas' => 'array',
        'how_heard'          => 'array',
        'pledge_accepted'    => 'boolean',
        'dob'                => 'date',
    ];
}
