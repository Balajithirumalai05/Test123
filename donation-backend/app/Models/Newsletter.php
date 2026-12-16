<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Newsletter extends Model
{
    use HasFactory;

    protected $table = 'newsletters';

    protected $fillable = [
        'title',
        'description',
        'pdf_path',
        'cover_image_path',
        'month',
        'year',
        'publish_date',
    ];

    protected $casts = [
        'publish_date' => 'date:Y-m-d',
        'month' => 'integer',
        'year' => 'integer',
    ];
}
