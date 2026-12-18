<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\InterfaceScreen;

class InterfaceScreenController extends Controller
{
    public function index()
    {
        $screens = InterfaceScreen::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return response()->json(['data' => $screens]);
    }
}
