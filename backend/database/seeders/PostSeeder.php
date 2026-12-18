<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        $base = [
            [
                'title' => "Effective ways to monetize mobile\napps for better perfomance",
                'category' => 'Mobile app',
                'image_path' => 'posts/blog-1.png',
            ],
            [
                'title' => "Why you our app, top 5 reason to\nchoose our app",
                'category' => 'User experience',
                'image_path' => 'posts/blog-2.png',
            ],
            [
                'title' => "Why you our app, top 5 reason to\nchoose our app",
                'category' => 'Mobile app',
                'image_path' => 'posts/blog-1.png',
            ],
        ];

        $posts = [];
        // 4 cycles = 12 articles (9 par page => 2 pages avec pagination)
        for ($i = 0; $i < 4; $i++) {
            foreach ($base as $index => $item) {
                $n = ($i * 3) + $index + 1;
                $posts[] = [
                    'slug' => 'blog-article-' . $n,
                    'title' => $item['title'],
                    'category' => $item['category'],
                    'image_path' => $item['image_path'],
                    'author' => 'Ahla Finance',
                    'external_url' => 'https://kalanidhithemes.com/live-preview/landing-page/appix/all-demo/03-App-Landing-Page-Static-Hero/index.html',
                    'comments_count' => 5,
                    'published_at' => '2023-05-12 00:00:00',
                    'is_published' => true,
                ];
            }
        }

        foreach ($posts as $post) {
            $slug = $post['slug'];
            Post::updateOrCreate(['slug' => $slug], $post);
        }

        Post::whereIn('slug', [
            'effective-ways-to-monetize-mobile',
            'why-you-our-app-top-5-reason-to',
            'why-you-our-app-top-5-reason-to-2',
        ])->delete();
    }
}