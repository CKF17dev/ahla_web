"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/site";
import { HeroPhoneCarousel } from "@/components/home/HeroPhoneCarousel";
import { img, useSiteImages } from "@/lib/useSiteImages";

export function Hero() {
  const images = useSiteImages();
  const grain = img(images, "hero.grain");
  const avatar1 = img(images, "hero.avatar_1");
  const avatar2 = img(images, "hero.avatar_2");
  const avatar3 = img(images, "hero.avatar_3");
  const badgeGooglePlay = img(images, "badge.google_play");
  const badgeAppStore = img(images, "badge.app_store");

  return (
    <section className="relative overflow-hidden bg-white pt-[4.8875rem]">
      {grain && (
        <Image
          src={grain}
          alt=""
          width={1250}
          height={1000}
          className="pointer-events-none absolute left-[20.9375rem] top-[8.274375rem] hidden h-[62.5rem] w-[78.125rem] max-w-none lg:block"
          aria-hidden="true"
        />
      )}
      <Container size="wide" className="relative">
        <div className="relative mx-auto flex max-w-[71.25rem] flex-col items-start gap-10 lg:min-h-[41.37625rem] lg:flex-row lg:items-start">
          {/* Colonne gauche */}
          <div className="relative z-10 w-full lg:w-[36.5625rem] lg:pt-[4.92rem]">
            <p className="text-[1rem] font-bold leading-[1.7rem] text-brand">
              Simplifiez vos transactions.|
            </p>

            <h1 className="mt-[0.9375rem] max-w-[30.41625rem] text-h1 font-bold text-navy">
              Votre solution mobile
              <br />
              pour payer, envoyer,
              <br />
              échanger
            </h1>

            <p className="mt-[1.375rem] max-w-[33.16125rem] text-body text-ink">
              Ahla Finance Digitale est une fintech tchadienne qui révolutionne l&apos;accès
              <br className="hidden lg:block" />
              {" "}aux services financiers à travers une application intuitive et sécurisée.
            </p>

            <div className="mt-[2.39875rem] flex items-center">
              <div className="flex items-center">
                {avatar1 && (
                  <Image src={avatar1} alt="" width={60} height={60} className="h-[3.75rem] w-[3.75rem] rounded-full" />
                )}
                {avatar2 && (
                  <Image src={avatar2} alt="" width={66} height={66} className="-ml-[1.25rem] h-[4.125rem] w-[4.125rem] rounded-full border-[0.1875rem] border-white" />
                )}
                {avatar3 && (
                  <Image src={avatar3} alt="" width={66} height={66} className="-ml-[1.25rem] h-[4.125rem] w-[4.125rem] rounded-full border-[0.1875rem] border-white" />
                )}
                <Link
                  href={SITE.storeUrls.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Voir la vidéo de présentation"
                  className="relative -ml-[1.25rem] flex h-[4.125rem] w-[4.125rem] items-center justify-center rounded-full border-[0.1875rem] border-white bg-white"
                >
                  <span className="flex h-[3.75rem] w-[3.75rem] items-center justify-center rounded-full bg-accent">
                    <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-hidden="true" className="ml-[0.125rem] h-[1.125rem] w-[0.86375rem]">
                      <path d="M1 1.5L13 9L1 16.5V1.5Z" fill="white" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            <p className="mt-[1.25rem] text-card font-bold text-ink">
              Une solution déjà adoptée au Tchad
            </p>
            <p className="mt-[0.5rem] text-[0.9375rem] leading-[1.1875rem] text-ink">
              Rejoignez le mouvement vers une finance plus simple et accessible
            </p>

            <div className="mt-[2.125rem] flex flex-wrap items-center gap-[1.5625rem]">
              <a
                href={SITE.storeUrls.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Télécharger Ahla Finance sur Google Play"
                className="inline-flex h-[4.125rem] w-[12.045rem] items-center justify-center rounded-[0.75rem] bg-black"
              >
                {badgeGooglePlay && (
                  <Image src={badgeGooglePlay} alt="Disponible sur Google Play" width={300} height={88} className="h-[2.25rem] w-[7.67rem]" />
                )}
              </a>
              <a
                href={SITE.storeUrls.appStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Télécharger Ahla Finance sur l'App Store"
                className="inline-flex h-[4.125rem] w-[12.22375rem] items-center justify-center rounded-[0.75rem] bg-black"
              >
                {badgeAppStore && (
                  <Image src={badgeAppStore} alt="Télécharger dans l'App Store" width={300} height={86} className="h-[2.25rem] w-[7.84875rem]" />
                )}
              </a>
            </div>
          </div>

          {/* Colonne droite : visuel téléphone */}
          <div className="relative mx-auto w-full max-w-[28.125rem] lg:mx-0 lg:ml-auto lg:w-[28.125rem]">
            <HeroPhoneCarousel />
          </div>
        </div>
      </Container>
    </section>
  );
}
