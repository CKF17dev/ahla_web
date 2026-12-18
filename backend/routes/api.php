<?php

use Illuminate\Http\Request;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\SiteImageController;
use App\Http\Controllers\Api\SiteStatController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\InterfaceScreenController;

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/{slug}', [PostController::class, 'show']);
Route::get('/interface-screens', [InterfaceScreenController::class, 'index']);
Route::get('/site-images', [SiteImageController::class, 'index']);
Route::get('/site-stats', [SiteStatController::class, 'index']);

