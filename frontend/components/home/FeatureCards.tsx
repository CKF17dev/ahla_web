"use client";

import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { img, useSiteImages } from "@/lib/useSiteImages";

type FeatureCardProps = {
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
  screenSrc: string;
  screenAlt: string;
  overlaySrc: string;
  grainSrc: string;
};

function FeatureCard({
  title,
  description,
  iconSrc,
  iconAlt,
  screenSrc,
  screenAlt,
  overlaySrc,
  grainSrc,
}: FeatureCardProps) {
  return (
    <div className="relative overflow-hidden rounded-[1.875rem] bg-navy">
      {grainSrc && (
        <Image
          src={grainSrc}
          alt=""
          width={831}
          height={828}
          className="pointer-events-none absolute -left-[5rem] -top-[3.625rem] h-[51.75rem] w-[51.9375rem] max-w-none opacity-60"
          aria-hidden="true"
        />
      )}

      <div className="relative flex flex-col gap-10 px-6 py-10 lg:min-h-[41.875rem] lg:flex-row lg:items-start lg:gap-0 lg:px-0 lg:py-0">
        <div className="relative mx-auto w-full max-w-[32.5rem] shrink-0 lg:mx-0 lg:ml-[9.4375rem] lg:mt-[3.75rem] lg:h-[34.375rem] lg:w-[32.5rem]">
          <div className="absolute left-0 top-[7.31625rem] hidden h-[23.75rem] w-[23.75rem] rounded-[1.875rem] bg-brand lg:block" />
          <div className="relative z-[1] mx-auto w-[16.875rem] lg:mx-0 lg:ml-[4.09375rem]">
            {screenSrc && (
              <Image src={screenSrc} alt={screenAlt} width={270} height={550} className="h-auto w-[16.875rem] rounded-[1.25rem]" />
            )}
          </div>
          {overlaySrc && (
            <Image
              src={overlaySrc}
              alt=""
              width={232}
              height={327}
              className="absolute right-0 top-[8.53125rem] z-[2] hidden h-[20.4375rem] w-[14.5rem] rounded-[1.25rem] lg:block"
              aria-hidden="true"
            />
          )}
        </div>

        <div className="relative z-[1] w-full lg:ml-[1.8125rem] lg:w-[32.5rem] lg:pt-[8.039375rem]">
          <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
            Nos solutions digitales
          </span>

          <div className="mt-[4.368125rem] flex h-[5rem] w-[5rem] items-center justify-center rounded-[1.25rem] bg-white">
            {iconSrc && <Image src={iconSrc} alt={iconAlt} width={50} height={50} className="h-[3.125rem] w-[3.125rem]" />}
          </div>

          <h2 className="mt-[2.1875rem] max-w-[32.7rem] whitespace-pre-line text-display-sm font-extrabold text-white">
            {title}
          </h2>

          <p className="mt-[1.0625rem] max-w-[32.489375rem] text-body text-white">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FeatureCards() {
  const images = useSiteImages();
  const grain = img(images, "card.grain");

  const cards = [
    {
      title: "Transférez et payez en toute\nsimplicité",
      description:
        "Effectuez vos transferts d’argent et paiements mobiles en quelques secondes, où que vous soyez. Grâce à une interface intuitive, Ahla rend les transactions rapides, sûres et accessibles à tous.",
      iconSrc: img(images, "card1.icon"),
      iconAlt: "Transfert et paiement",
      screenSrc: img(images, "card1.screen"),
      screenAlt: "Écran de transfert d'argent Ahla Finance",
      overlaySrc: img(images, "card1.overlay"),
    },
    {
      title: "Convertissez vos devises en toute\nconfiance",
      description:
        "Avec notre outil intégré de change, échangez vos devises au meilleur taux du marché local. Plus besoin de se déplacer, tout se fait directement depuis l’application, en toute transparence.",
      iconSrc: img(images, "card2.icon"),
      iconAlt: "Change de devises",
      screenSrc: img(images, "card2.screen"),
      screenAlt: "Écran de change de devises Ahla Finance",
      overlaySrc: img(images, "card2.overlay"),
    },
    {
      title: "Paiements rapides par QR Code",
      description:
        "Réglez vos achats en un scan grâce au QR code sécurisé. Une solution moderne pour les commerces et les clients, sans besoin de contact ni d'espèces. Rapide, pratique et sans stress.",
      iconSrc: img(images, "card3.icon"),
      iconAlt: "Paiement QR Code",
      screenSrc: img(images, "card3.screen"),
      screenAlt: "Écran de paiement QR Code Ahla Finance",
      overlaySrc: img(images, "card3.overlay"),
    },
  ] as const;

  return (
    <section className="bg-white py-0">
      <Container size="wide">
        <div className="flex flex-col">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className="sticky"
              style={{ top: `calc(6.761875rem + ${index * 1.25}rem)` }}
            >
              <FeatureCard {...card} grainSrc={grain} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
