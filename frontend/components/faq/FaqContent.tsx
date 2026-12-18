"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/site";
import { img, useSiteImages } from "@/lib/useSiteImages";

type FaqItem = { question: string; answer: string };

const LEFT: FaqItem[] = [
  {
    question: "Comment créer un compte sur Ahla Finance ?",
    answer:
      "Pour créer un compte, il faut d’abord télécharger l’application Ahla\nFinance depuis le Google Play Store ou l’App Store. Une fois\nl’application installée, ouvrez-la et appuyez sur \"Créer un compte\".\nVous devrez ensuite saisir votre numéro de téléphone. Un code de\nvérification vous sera envoyé par SMS. Une fois ce code saisi, vous\npourrez compléter vos informations personnelles comme votre nom,\nvotre prénom et choisir un mot de passe. Après validation, votre\ncompte sera activé et vous pourrez commencer à utiliser l’application.",
  },
  {
    question: "Comment faire un transfert d’argent avec\nAhla Finance ?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
  {
    question: "Comment changer des devises avec Ahla\nFinance ?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
  {
    question: "Comment payer avec un QR code ?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
];

const RIGHT: FaqItem[] = [
  {
    question: "Est-ce qu’il y a des frais lors des transactions\n?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
  {
    question: "Comment recharger mon compte Ahla ?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
  {
    question: "Est-ce que mon argent est en sécurité sur\nAhla Finance ?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
  {
    question: "Que faire si j’oublie mon mot de passe ?",
    answer: "Réponse à compléter (contenu non fourni dans la maquette exportée).",
  },
];

export function FaqContent() {
  const [openKey, setOpenKey] = useState<string>("left-0");
  const images = useSiteImages();
  const grain = img(images, "card.grain");
  const appPhone = img(images, "about.app_phone");
  const badgeGooglePlay = img(images, "badge.google_play");
  const badgeAppStore = img(images, "badge.app_store");

  return (
    <>
      <section className="bg-white pb-[3.125rem] pt-[5rem]">
        <Container size="default">
          <div className="flex justify-center">
            <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
              Question &amp; Réponse
            </span>
          </div>

          <h1 className="mt-[0.625rem] text-center text-display font-extrabold text-ink">
            <span className="text-brand">FAQs -</span> Foire aux questions
          </h1>

          <div className="mx-auto mt-[3.125rem] grid max-w-[71.25rem] grid-cols-1 gap-[1.875rem] lg:grid-cols-2">
            <div className="space-y-[1.25rem]">
              {LEFT.map((item, i) => (
                <FaqRow
                  key={item.question}
                  item={item}
                  isOpen={openKey === `left-${i}`}
                  onToggle={() => setOpenKey(openKey === `left-${i}` ? "" : `left-${i}`)}
                />
              ))}
            </div>
            <div className="space-y-[1.25rem]">
              {RIGHT.map((item, i) => (
                <FaqRow
                  key={item.question}
                  item={item}
                  isOpen={openKey === `right-${i}`}
                  onToggle={() => setOpenKey(openKey === `right-${i}` ? "" : `right-${i}`)}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-[3.125rem]">
        <Container size="wide">
          <div className="relative overflow-hidden rounded-[1.875rem] bg-navy px-6 py-12 lg:min-h-[36.6875rem] lg:px-0 lg:py-0">
            {grain && (
              <Image
                src={grain}
                alt=""
                width={831}
                height={828}
                className="pointer-events-none absolute left-[16.84375rem] top-[-22rem] h-[51.75rem] w-[51.9375rem] max-w-none opacity-60"
                aria-hidden="true"
              />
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

function FaqRow({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-[0.625rem] bg-white px-[1.25rem] py-[0.9375rem]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <span className={["whitespace-pre-line text-faq font-bold", isOpen ? "text-faq-open" : "text-ink"].join(" ")}>
          {item.question}
        </span>
        <span className="mt-[0.25rem] shrink-0 text-navy" aria-hidden="true">
          {isOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          )}
        </span>
      </button>

      {isOpen && (
        <p className="mt-[1rem] whitespace-pre-line text-body text-ink">
          {item.answer}
        </p>
      )}
    </div>
  );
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
