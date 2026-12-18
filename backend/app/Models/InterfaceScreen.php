<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InterfaceScreen extends Model
{
     protected $fillable = ['image_path', 'alt', 'sort_order', 'is_active'];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    protected $appends = ['image_url'];

    public function getImageUrlAttribute(): string
    {
        return asset('storage/' . ltrim($this->image_path, '/'));
    }
}
