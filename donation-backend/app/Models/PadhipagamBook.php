<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PadhipagamBook extends Model
{
    protected $fillable = [
        'title',
        'author',
        'description',
        'genre',
        'price',
        'mrp',
        'cover_image',
        'isbn',
        'language',
        'pages',
        'publisher',
        'published_year',
        'stock',
        'is_active',
        'is_featured',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'is_featured' => 'boolean',
    ];
}
