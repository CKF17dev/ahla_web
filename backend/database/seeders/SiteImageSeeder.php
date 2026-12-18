<?php

namespace Database\Seeders;

use App\Models\SiteImage;
use Illuminate\Database\Seeder;

class SiteImageSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            // Logos / badges
            ['key' => 'logo.main', 'image_path' => 'site/logo-ahla.png', 'alt' => 'Ahla Finance'],
            ['key' => 'logo.white', 'image_path' => 'site/logo-ahla-blanc.png', 'alt' => 'Ahla Finance'],
            ['key' => 'badge.google_play', 'image_path' => 'site/badge-google-play.png', 'alt' => 'Disponible sur Google Play'],
            ['key' => 'badge.app_store', 'image_path' => 'site/badge-app-store.png', 'alt' => "Télécharger dans l'App Store"],

            // Hero
            ['key' => 'hero.grain', 'image_path' => 'site/hero-grain.png', 'alt' => ''],
            ['key' => 'hero.avatar_1', 'image_path' => 'site/hero-avatar-1.png', 'alt' => ''],
            ['key' => 'hero.avatar_2', 'image_path' => 'site/hero-avatar-2.png', 'alt' => ''],
            ['key' => 'hero.avatar_3', 'image_path' => 'site/hero-avatar-3.png', 'alt' => ''],
            ['key' => 'hero.phone_frame', 'image_path' => 'site/hero-phone-frame.png', 'alt' => "Aperçu de l'application Ahla Finance"],
            ['key' => 'hero.star_sm', 'image_path' => 'site/star-sm.png', 'alt' => ''],
            ['key' => 'hero.star_sm_2', 'image_path' => 'site/star-sm-2.png', 'alt' => ''],

            // À propos (home)
            ['key' => 'about.phone', 'image_path' => 'site/about-phone.png', 'alt' => 'Application Ahla Finance'],
            ['key' => 'about.photo', 'image_path' => 'site/about-photo.png', 'alt' => "Utilisatrice de l'application Ahla Finance"],
            ['key' => 'about.wave', 'image_path' => 'site/about-wave.png', 'alt' => ''],

            // À propos (page)
            ['key' => 'about.side', 'image_path' => 'pages/about-side.png', 'alt' => 'Application Ahla Finance'],
            ['key' => 'about.app_phone', 'image_path' => 'pages/about-app-phone.png', 'alt' => 'Application mobile Ahla Finance'],

            // Cartes fonctionnalités
            ['key' => 'card.grain', 'image_path' => 'site/card-grain.png', 'alt' => ''],
            ['key' => 'card1.icon', 'image_path' => 'site/card1-icon.png', 'alt' => 'Transfert et paiement'],
            ['key' => 'card1.screen', 'image_path' => 'site/card1-screen.png', 'alt' => "Écran de transfert d'argent Ahla Finance"],
            ['key' => 'card1.overlay', 'image_path' => 'site/card1-overlay.png', 'alt' => ''],
            ['key' => 'card2.icon', 'image_path' => 'site/card2-icon.png', 'alt' => 'Change de devises'],
            ['key' => 'card2.screen', 'image_path' => 'site/card2-screen.png', 'alt' => 'Écran de change de devises Ahla Finance'],
            ['key' => 'card2.overlay', 'image_path' => 'site/card2-overlay.png', 'alt' => ''],
            ['key' => 'card3.icon', 'image_path' => 'site/card3-icon.png', 'alt' => 'Paiement QR Code'],
            ['key' => 'card3.screen', 'image_path' => 'site/card3-screen.png', 'alt' => 'Écran de paiement QR Code Ahla Finance'],
            ['key' => 'card3.overlay', 'image_path' => 'site/card3-overlay.png', 'alt' => ''],

            // Offres
            ['key' => 'offer.security', 'image_path' => 'site/offer-icon-security.png', 'alt' => ''],
            ['key' => 'offer.support', 'image_path' => 'site/offer-icon-support.png', 'alt' => ''],
            ['key' => 'offer.nav', 'image_path' => 'site/offer-icon-nav.png', 'alt' => ''],
            ['key' => 'offer.4', 'image_path' => 'site/offer-icon-4.png', 'alt' => ''],
            ['key' => 'offer.5', 'image_path' => 'site/offer-icon-5.png', 'alt' => ''],
            ['key' => 'offer.6', 'image_path' => 'site/offer-icon-6.png', 'alt' => ''],

            // Étapes
            ['key' => 'step.1', 'image_path' => 'site/step-1.png', 'alt' => ''],
            ['key' => 'step.2', 'image_path' => 'site/step-2.png', 'alt' => ''],
            ['key' => 'step.3', 'image_path' => 'site/step-3.png', 'alt' => ''],

            // Contact
            ['key' => 'contact.email', 'image_path' => 'site/contact-email.png', 'alt' => ''],
            ['key' => 'contact.phone', 'image_path' => 'site/contact-phone.png', 'alt' => ''],
            ['key' => 'contact.location', 'image_path' => 'site/contact-location.png', 'alt' => ''],
        ];

        foreach ($items as $item) {
            SiteImage::updateOrCreate(['key' => $item['key']], $item);
        }
    }
}
