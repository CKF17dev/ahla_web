"use client";

import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { img, useSiteImages } from "@/lib/useSiteImages";

const OFFERS = [
  {
    key: "offer.security",
    title: "Sécurité certifiée",
    description:
      "Nous respectons les normes\ninternationales pour garantir la\nprotection de vos données.",
  },
  {
    key: "offer.support",
    title: "Support à votre écoute",
    description:
      "Notre service client est disponible 7\njours sur 7, prêt à vous assister à\ntout moment.",
  },
  {
    key: "offer.nav",
    title: "Navigation intuitive",
    description:
      "Une interface simple qui facilite\ntoutes vos opérations quotidiennes,\nen toute simplicité.",
  },
] as const;

export function OffersSection() {
  const images = useSiteImages();
  const wave = img(images, "about.wave");

  return (
    <section className="relative overflow-hidden bg-white pb-[3.125rem] pt-[3.125rem]">
      {wave && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[12rem] lg:h-[25.625rem]" aria-hidden="true">
          <Image src={wave} alt="" fill className="object-cover object-top" sizes="100vw" />
        </div>
      )}
      <Container size="default" className="relative">
        <div className="mx-auto max-w-[71.25rem]">
          <h2 className="text-center text-display font-extrabold text-brand">
            Nous vous offrons
          </h2>

          <div className="relative mt-[3.125rem]">
            <button
              type="button"
              aria-label="Précédent"
              className="absolute -left-[3.125rem] top-[10.23625rem] hidden h-[1.875rem] w-[1.875rem] items-center justify-center rounded-full border border-muted-light text-[1.375rem] leading-[1.65rem] text-muted-light lg:flex"
            >
              ‹
            </button>

            <div className="grid grid-cols-1 gap-[0.9375rem] md:grid-cols-2 lg:grid-cols-3">
              {OFFERS.map((offer) => {
                const icon = img(images, offer.key);
                return (
                  <div
                    key={offer.title}
                    className="flex min-h-[20.8475rem] flex-col items-center rounded-[1.25rem] bg-white px-6 pb-8 pt-[3.125rem]"
                  >
                    <div className="flex h-[5.625rem] w-[5.625rem] items-center justify-center rounded-[1.25rem] bg-brand">
                      {icon && <Image src={icon} alt="" width={56} height={56} className="h-[3.5rem] w-[3.5rem]" aria-hidden="true" />}
                    </div>
                    <h3 className="mt-[1.875rem] text-center text-card font-bold text-brand">
                      {offer.title}
                    </h3>
                    <p className="mt-[0.5625rem] max-w-[16.64375rem] whitespace-pre-line text-center text-body text-ink">
                      {offer.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Suivant"
              className="absolute -right-[3.125rem] top-[10.23625rem] hidden h-[1.875rem] w-[1.875rem] items-center justify-center rounded-full border border-muted-light text-[1.375rem] leading-[1.65rem] text-muted-light lg:flex"
            >
              ›
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
