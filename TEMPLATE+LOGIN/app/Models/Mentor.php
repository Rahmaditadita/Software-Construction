<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Mentor extends Model
{
    use HasFactory;
    
    protected $table = 'mentors';

    protected $guarded = [];

    protected $fillable = [
        'name',
        'profile',
        'email',
        'profession'
    ];
}
