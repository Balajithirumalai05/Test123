<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class AadharikaMember extends Model
{
    use HasFactory;

    protected $table = 'aadharika_members';

    protected $fillable = [
        'name',
        'phone',
        'email',
        'address',
        'city',
        'district',
        'state',
    ];
}
