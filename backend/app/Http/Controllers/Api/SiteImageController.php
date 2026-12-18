<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteImage;

class SiteImageController extends Controller
{
    public function index()
    {
        $images = SiteImage::query()->get()->keyBy('key');

        return response()->json(['data' => $images]);
    }
}
