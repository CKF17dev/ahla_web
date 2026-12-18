<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\InterfaceScreen;
use Illuminate\Database\Seeder;

class InterfaceScreenSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $screens = [
            ['image_path' => 'interfaces/hero-phone-screen.png', 'alt' => "Écran Ahla Finance", 'sort_order' => 1],
            ['image_path' => 'interfaces/interface-1.png', 'alt' => "Interface Ahla Finance 1", 'sort_order' => 2],
            ['image_path' => 'interfaces/interface-2.png', 'alt' => "Interface Ahla Finance 2", 'sort_order' => 3],
            ['image_path' => 'interfaces/interface-3.png', 'alt' => "Interface Ahla Finance 3", 'sort_order' => 4],
            ['image_path' => 'interfaces/interface-4.png', 'alt' => "Interface Ahla Finance 4", 'sort_order' => 5],
            ['image_path' => 'interfaces/interface-5.png', 'alt' => "Interface Ahla Finance 5", 'sort_order' => 6],
        ];

        foreach ($screens as $screen) {
            InterfaceScreen::updateOrCreate(
                ['image_path' => $screen['image_path']],
                $screen + ['is_active' => true]
            );
        }
    }
}
