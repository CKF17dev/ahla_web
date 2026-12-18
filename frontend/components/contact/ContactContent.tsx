"use client";

import Image from "next/image";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/site";
import { img, useSiteImages } from "@/lib/useSiteImages";

export function ContactContent() {
  const images = useSiteImages();
  const wave = img(images, "about.wave");
  const grain = img(images, "card.grain");
  const emailIcon = img(images, "contact.email");
  const phoneIcon = img(images, "contact.phone");
  const locationIcon = img(images, "contact.location");

  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sent");
  }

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
              Contactez Nous
            </span>
          </div>

          <h1 className="mt-[0.625rem] text-center text-display font-extrabold text-ink">
            Une question ? <span className="text-brand">Discutons-en</span>
          </h1>

          <p className="mx-auto mt-[1.25rem] max-w-[57.178625rem] text-center text-body text-ink">
            Vous avez besoin d&apos;aide, d&apos;informations ou souhaitez en savoir plus sur nos services ?
            <br className="hidden lg:block" />
            Notre équipe est là pour vous accompagner. N&apos;hésitez pas à nous contacter, nous vous répondrons dans les plus brefs délais.
          </p>

          <div className="mx-auto mt-[3.3125rem] grid max-w-[56.25rem] grid-cols-1 gap-10 md:grid-cols-3">
            <ContactCard icon={emailIcon} iconW={45} iconH={35} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
            <ContactCard icon={phoneIcon} iconW={26} iconH={44} label="Téléphone us" value={SITE.phone} href={`tel:${SITE.phoneHref}`} />
            <ContactCard icon={locationIcon} iconW={36} iconH={40} label="Où sommes nous" value="Ouvrir Google Maps" href="https://www.google.com/maps" external />
          </div>
        </Container>
      </section>

      <section className="bg-white pb-[3.125rem]">
        <Container size="wide">
          <div className="relative overflow-hidden rounded-[1.875rem] bg-[#142e53] px-6 py-12 lg:px-0 lg:py-[4.6875rem]">
            {grain && (
              <Image
                src={grain}
                alt=""
                width={831}
                height={828}
                className="pointer-events-none absolute left-[10.59375rem] top-[-12.6475rem] h-[51.75rem] w-[51.9375rem] max-w-none opacity-60"
                aria-hidden="true"
              />
            )}

            <div className="relative mx-auto max-w-[71.25rem]">
              <div className="flex justify-center">
                <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
                  Écrivez-nous
                </span>
              </div>

              <h2 className="mt-[0.625rem] text-center text-display font-extrabold text-white">
                Laissez-nous un message
              </h2>
              <p className="mx-auto mt-[0.625rem] max-w-[41.619375rem] text-center text-body text-white">
                Remplissez le formulaire ci-dessous, notre équipe vous répondra dans les plus brefs délais.
              </p>

              <form onSubmit={onSubmit} className="mx-auto mt-[3.3125rem] max-w-[71.25rem]">
                <div className="grid grid-cols-1 gap-[2rem] md:grid-cols-2 lg:grid-cols-3">
                  <Field label="Nom *" name="name" required placeholder="Nom *" />
                  <Field label="Email *" name="email" type="email" required placeholder="Email *" />
                  <Field label="Nom de l’entreprise" name="company" placeholder="Nom de l’entreprise" />
                  <Field label="Pays" name="country" placeholder="Pays" />
                  <Field label="Téléphone" name="phone" placeholder="Téléphone" />
                  <Field label="Site web" name="website" placeholder="Site web" />
                </div>

                <div className="mt-[2rem]">
                  <label className="sr-only" htmlFor="message">Votre message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Votre message"
                    rows={5}
                    className="min-h-[8.3125rem] w-full rounded-[0.625rem] border border-[#636778] bg-[#323542] px-[1.25rem] py-[0.875rem] text-[1rem] leading-[1.5rem] text-white outline-none placeholder:text-white focus:border-brand"
                  />
                </div>

                <div className="mt-[2.375rem] flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <label className="flex items-start gap-3 text-body text-[#afafaf]">
                    <input type="checkbox" name="consent" className="mt-[0.2rem] h-[0.9375rem] w-[0.9375rem] shrink-0 rounded-[0.125rem] border border-[#636778] bg-transparent accent-brand" />
                    <span>J’accepte de recevoir des emails, newsletters et messages promotionnels.</span>
                  </label>

                  <button
                    type="submit"
                    className="inline-flex h-[2.75rem] w-[10.258125rem] shrink-0 items-center justify-center self-end rounded-full bg-brand text-[1rem] font-bold leading-[1.5rem] text-white transition-colors hover:bg-brand-deep"
                  >
                    Envoyer
                  </button>
                </div>

                {status === "sent" && (
                  <p className="mt-4 text-right text-body text-white/80" role="status">
                    Merci, votre message a bien été pris en compte (envoi backend à brancher).
                  </p>
                )}
              </form>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-[3.125rem]">
        <Container size="wide">
          <div className="overflow-hidden rounded-[1.25rem]">
            <iframe
              title="Localisation Ahla Finance"
              src="https://www.google.com/maps?q=N'Djamena%2C%20Tchad&output=embed"
              className="h-[31.25rem] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Container>
      </section>
    </>
  );
}

function ContactCard({
  icon,
  iconW,
  iconH,
  label,
  value,
  href,
  external,
}: {
  icon: string;
  iconW: number;
  iconH: number;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex h-[5.625rem] w-[5.625rem] items-center justify-center rounded-[1.25rem] bg-brand">
        {icon ? <Image src={icon} alt="" width={iconW} height={iconH} className="h-auto w-auto" aria-hidden="true" /> : null}
      </div>
      <p className="mt-[1.875rem] text-[1rem] leading-[1rem] text-ink">{label}</p>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="mt-[0.75rem] text-[1.25rem] font-bold leading-[2.125rem] text-ink hover:text-brand"
      >
        {value}
      </a>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="sr-only" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="h-[3.625rem] w-full rounded-[0.625rem] border border-[#636778] bg-[#323542] px-[1.25rem] text-[1rem] text-white outline-none placeholder:text-white focus:border-brand"
      />
    </div>
  );
}
