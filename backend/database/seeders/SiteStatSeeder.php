<?php

namespace Database\Seeders;

use App\Models\SiteStat;
use Illuminate\Database\Seeder;

class SiteStatSeeder extends Seeder
{
    public function run(): void
    {
        $stats = [
            ['value' => '0M+', 'label' => 'Utilisateurs', 'sort_order' => 1],
            ['value' => '0+', 'label' => 'Avis', 'sort_order' => 2],
            ['value' => '0+', 'label' => 'Pays', 'sort_order' => 3],
            ['value' => '0M+', 'label' => 'Abonnés', 'sort_order' => 4],
        ];

        foreach ($stats as $stat) {
            SiteStat::updateOrCreate(
                ['label' => $stat['label'], 'sort_order' => $stat['sort_order']],
                $stat
            );
        }
    }
}
