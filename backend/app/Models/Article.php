<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Article extends Model
{
   protected $fillable = [
    'title',
    'slug',
    'content',
    'source_url',
    'reference_links',
    'is_updated',
];


    protected $casts = [
        'reference_links' => 'array',
        'is_updated' => 'boolean',
    ];
}
