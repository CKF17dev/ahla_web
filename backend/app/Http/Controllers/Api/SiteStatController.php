<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SiteStat;

class SiteStatController extends Controller
{
    public function index()
    {
        $stats = SiteStat::query()->orderBy('sort_order')->orderBy('id')->get();

        return response()->json(['data' => $stats]);
    }
}
