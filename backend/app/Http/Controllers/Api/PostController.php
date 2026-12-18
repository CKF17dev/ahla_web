<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $query = Post::query()
            ->where('is_published', true)
            ->orderByDesc('published_at')
            ->orderByDesc('id');

        $limit = $request->integer('limit');
        if ($limit > 0) {
            $query->limit($limit);
        }

        return response()->json(['data' => $query->get()]);
    }

    public function show(string $slug)
    {
        $post = Post::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        return response()->json(['data' => $post]);
    }
}