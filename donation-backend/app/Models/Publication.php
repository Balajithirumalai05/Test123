<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Publication extends Model
{
    use HasFactory;

    protected $fillable = [
        'book_name',
        'author',
        'introduction',
        'published_by',
        'received_by',
        'location',
        'date',
        'time',
        'poster',
        'photos',
        'video',
    ];

    protected $casts = [
        'photos' => 'array',
        'video'  => 'array',
    ];
}
