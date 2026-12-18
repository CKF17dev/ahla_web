"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/site";
import { img, useSiteImages } from "@/lib/useSiteImages";

type TabKey = "presentation" | "pourquoi" | "engagements";

const TABS: { key: TabKey; label: string }[] = [
  { key: "presentation", label: "Présentation" },
  { key: "pourquoi", label: "Pourquoi Ahla" },
  { key: "engagements", label: "Nos engagements" },
];

export function AProposContent() {
  const [active, setActive] = useState<TabKey>("presentation");
  const images = useSiteImages();
  const wave = img(images, "about.wave");
  const side = img(images, "about.side");
  const appPhone = img(images, "about.app_phone");
  const grain = img(images, "card.grain");
  const badgeGooglePlay = img(images, "badge.google_play");
  const badgeAppStore = img(images, "badge.app_store");

  return (
    <>
      <section className="relative overflow-hidden bg-white pb-[3.125rem] pt-[5rem]">
        {wave && (
          <div className="pointer-events-none absolute inset-x-0 top-[7.16rem] h-[25.625rem]" aria-hidden="true">
            <Image src={wave} alt="" fill className="object-cover object-top" sizes="100vw" />
          </div>
        )}

        <Container size="default" className="relative">
          <div className="flex justify-center">
            <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
              À propos
            </span>
          </div>

          <h1 className="mt-[0.2625rem] text-center text-display font-extrabold text-ink">
            Découvrez <span className="text-brand">Ahla Finance</span>
          </h1>

          <p className="mx-auto mt-[0.625rem] max-w-[41.2999375rem] text-center text-body text-ink">
            Qui sommes-nous, quelle est notre mission, et quels sont nos engagements envers vous ?
          </p>
        </Container>
      </section>

      <section className="relative bg-white pb-[3.125rem]">
        <Container size="wide">
          <div className="mx-auto grid max-w-[100.90625rem] grid-cols-1 items-start gap-6 lg:grid-cols-[80.53125rem_20.3125rem]">
            <div className="rounded-[0.625rem] bg-white px-[1.875rem] pb-[3.75rem] pt-[1.875rem] shadow-about">
              <div className="flex flex-wrap gap-[0.625rem]" role="tablist" aria-label="À propos">
                {TABS.map((tab) => {
                  const selected = active === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`panel-${tab.key}`}
                      id={`tab-${tab.key}`}
                      onClick={() => setActive(tab.key)}
                      className={[
                        "h-[3.09375rem] rounded-[0.625rem] px-[2rem] text-[0.9375rem] font-semibold leading-[1.59375rem] transition-colors",
                        selected
                          ? "bg-[linear-gradient(90deg,#2e64ba_0%,#0c3260_100%)] text-white shadow-tab"
                          : "bg-surface-tab text-muted",
                      ].join(" ")}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-[2.5rem]" role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`}>
                {active === "presentation" && <PresentationPanel />}
                {active === "pourquoi" && <SimplePanel text="Contenu « Pourquoi Ahla » à fournir (contenu non exporté dans la maquette)." />}
                {active === "engagements" && <SimplePanel text="Contenu « Nos engagements » à fournir (contenu non exporté dans la maquette)." />}
              </div>
            </div>

            <div className="mx-auto w-full max-w-[20.3125rem]">
              {side && (
                <Image src={side} alt="Application Ahla Finance" width={325} height={549} className="h-auto w-full" />
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-[3.125rem]">
        <Container size="wide">
          <div className="relative overflow-hidden rounded-[1.875rem] bg-navy px-6 py-12 lg:min-h-[36.6875rem] lg:px-0 lg:py-0">
            {grain && (
              <Image src={grain} alt="" width={831} height={828} className="pointer-events-none absolute left-[16.84375rem] top-[-22rem] h-[51.75rem] w-[51.9375rem] max-w-none opacity-60" aria-hidden="true" />
            )}

            <div className="relative mx-auto flex max-w-[71.25rem] flex-col items-start gap-10 lg:flex-row lg:items-center lg:pt-[5.730625rem]">
              <div className="max-w-[33.228625rem] lg:ml-[3.125rem]">
                <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
                  Téléchargez
                </span>

                <h2 className="mt-[0.6375rem] whitespace-pre-line text-display font-extrabold text-white">
                  {"Notre application est\ndisponible pour\nAndroid & iOS"}
                </h2>

                <p className="mt-[0.625rem] max-w-[29.57875rem] text-body text-white">
                  Ahla vous permet d’envoyer et de recevoir de l’argent, suivre vos
                  dépenses et gérer vos finances au quotidien, en toute simplicité.
                </p>

                <div className="mt-[2.67rem] flex flex-wrap items-center gap-[0.9375rem]">
                  <StoreBadge href={SITE.storeUrls.googlePlay} src={badgeGooglePlay} alt="Disponible sur Google Play" label="Télécharger sur Google Play" />
                  <StoreBadge href={SITE.storeUrls.appStore} src={badgeAppStore} alt="Télécharger dans l'App Store" label="Télécharger sur l'App Store" />
                </div>
              </div>

              <div className="mx-auto w-full max-w-[28rem] lg:ml-auto lg:mr-[3.125rem]">
                {appPhone && (
                  <Image src={appPhone} alt="Application mobile Ahla Finance" width={700} height={900} className="h-auto w-full" />
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function PresentationPanel() {
  return (
    <div className="space-y-[2.5rem]">
      <Block
        title="Qui sommes-nous ?"
        text={"Ahla est une équipe jeune, dynamique et passionnée, née de la volonté de répondre aux enjeux financiers au Tchad. Nous concevons des outils numériques\naccessibles et fiables pour accompagner chacun au quotidien."}
      />
      <Block
        title="Notre mission"
        text={"Offrir à nos utilisateurs une expérience fluide, sécurisée et inclusive pour la gestion de leurs transactions et de leur budget, tout en tenant compte des réalités\nlocales."}
      />
      <Block
        title="Notre vision"
        text={"Être une référence en matière de solutions financières numériques sur le continent africain, en misant sur l'innovation, l'accessibilité et la confiance."}
      />
    </div>
  );
}

function Block({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <div className="flex items-start gap-[0.625rem]">
        <span className="mt-[0.125rem] h-[1.5625rem] w-[0.3125rem] shrink-0 rounded-[0.3125rem] bg-[linear-gradient(180deg,#2e64ba_0%,#0c3260_100%)]" aria-hidden="true" />
        <h3 className="text-h3 font-bold text-brand">{title}</h3>
      </div>
      <p className="mt-[1rem] whitespace-pre-line text-body-relaxed text-muted">{text}</p>
    </div>
  );
}

function SimplePanel({ text }: { text: string }) {
  return <p className="text-body-relaxed text-muted">{text}</p>;
}

function StoreBadge({ href, src, alt, label }: { href: string; src: string; alt: string; label: string }) {
  if (!src) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-[3.875rem] w-[12.630625rem] items-center justify-center rounded-[0.75rem] bg-white"
    >
      <Image src={src} alt={alt} width={300} height={88} className="h-[2.25rem] w-auto" />
    </a>
  );
}
