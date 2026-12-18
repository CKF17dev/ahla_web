"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/site";
import { img, useSiteImages } from "@/lib/useSiteImages";

function StoreIcon({ kind }: { kind: "android" | "apple" }) {
  return (
    <span className="flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-full border border-white">
      {kind === "android" ? (
        <svg width="14" height="16" viewBox="0 0 14 16" fill="white" aria-hidden="true" className="h-[1rem] w-[0.875rem]">
          <path d="M10.2 1.4 11.3.1a.3.3 0 1 0-.5-.4L9.6 1.1A5.6 5.6 0 0 0 7 0a5.6 5.6 0 0 0-2.6.6L3.2-.3a.3.3 0 1 0-.5.4l1.1 1.3A5.7 5.7 0 0 0 1 6.2V12c0 .8.7 1.5 1.5 1.5h.7v1.7c0 .7.6 1.3 1.3 1.3.8 0 1.4-.6 1.4-1.3v-1.7h2.2v1.7c0 .7.6 1.3 1.4 1.3.7 0 1.3-.6 1.3-1.3v-1.7h.7c.8 0 1.5-.7 1.5-1.5V6.2c0-2-.9-3.8-2.4-4.8ZM4.8 4.7a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Zm4.4 0a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4Z" />
        </svg>
      ) : (
        <svg width="13" height="16" viewBox="0 0 13 16" fill="white" aria-hidden="true" className="h-[1rem] w-[0.8125rem]">
          <path d="M10.7 8.5c0-2 1.7-3 1.8-3A3.7 3.7 0 0 0 9.6 4c-1.2-.1-2.3.7-2.9.7-.6 0-1.5-.7-2.5-.7A3.9 3.9 0 0 0 1 6c-1.4 2.4-.4 6 .9 8 .7.9 1.4 1.9 2.4 1.9 1 0 1.3-.6 2.5-.6 1.1 0 1.5.6 2.5.6 1 0 1.7-.9 2.3-1.8.8-1 .1-1.1.1-2.4 0-1.5-.8-2.2-1-2.3ZM8.8 2.7c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.1-.5.6-.9 1.5-.8 2.4.9.1 1.8-.4 2.3-1Z" />
        </svg>
      )}
    </span>
  );
}

export function StepsSection() {
  const images = useSiteImages();
  const grain = img(images, "card.grain");
  const step1 = img(images, "step.1");
  const step2 = img(images, "step.2");
  const step3 = img(images, "step.3");

  return (
    <section className="bg-white py-0">
      <Container size="wide">
        <div className="relative overflow-hidden rounded-[1.25rem] bg-navy px-6 py-16 lg:min-h-[49.035rem] lg:px-0 lg:py-0">
          {grain && (
            <Image
              src={grain}
              alt=""
              width={831}
              height={828}
              className="pointer-events-none absolute left-[16.84375rem] top-[-31.871875rem] h-[51.75rem] w-[51.9375rem] max-w-none opacity-60"
              aria-hidden="true"
            />
          )}

          <div className="relative mx-auto max-w-[71.25rem] lg:pt-[6.25rem]">
            <div className="flex justify-center">
              <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
                Rapide et facile
              </span>
            </div>

            <h2 className="mt-[0.6375rem] text-center text-display font-extrabold text-white">
              Comment ça fonctionne en 3 étapes
            </h2>

            <div className="mt-[3.125rem] grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-0">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-[5.625rem] w-[5.625rem] items-center justify-center rounded-[1.25rem] bg-white">
                  {step1 && <Image src={step1} alt="" width={54} height={54} className="h-[3.375rem] w-[3.375rem]" aria-hidden="true" />}
                </div>
                <h3 className="mt-[2.5rem] text-card font-bold text-white">Téléchargez l&apos;app</h3>
                <div className="mt-[0.625rem] flex items-center gap-[0.625rem]">
                  <Link href={SITE.storeUrls.googlePlay} target="_blank" rel="noopener noreferrer" aria-label="Télécharger sur Android">
                    <StoreIcon kind="android" />
                  </Link>
                  <Link href={SITE.storeUrls.appStore} target="_blank" rel="noopener noreferrer" aria-label="Télécharger sur Apple">
                    <StoreIcon kind="apple" />
                  </Link>
                </div>
                <p className="mt-[1.375rem] max-w-[22.505rem] text-body text-white">
                  Téléchargez l&apos;application. Elle est disponible pour
                  <br className="hidden lg:block" />
                  {" "}Android, Mac et Windows.
                </p>
                <div className="mt-[2.08625rem] flex w-full max-w-[22.5rem] items-center">
                  <div className="hidden flex-1 lg:block" />
                  <span className="mx-auto flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-full border border-muted-steel text-body leading-[2.375rem] text-muted-steel">01</span>
                  <div className="hidden h-px flex-1 bg-white/20 lg:block" />
                </div>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-[5.625rem] w-[5.625rem] items-center justify-center rounded-[1.25rem] bg-white">
                  {step2 && <Image src={step2} alt="" width={54} height={54} className="h-[3.375rem] w-[3.375rem]" aria-hidden="true" />}
                </div>
                <h3 className="mt-[2.5rem] text-card font-bold text-white">Créez votre compte</h3>
                <p className="mt-[1.125rem] text-body text-white">La création de compte est gratuite</p>
                <p className="mt-[1.375rem] max-w-[15.858125rem] text-body text-white">
                  Inscrivez-vous gratuitement
                  <br className="hidden lg:block" />
                  {" "}pour la période d&apos;essai.
                </p>
                <div className="mt-[2.08625rem] flex w-full max-w-[22.5rem] items-center">
                  <div className="hidden h-px flex-1 bg-white/20 lg:block" />
                  <span className="mx-auto flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-full border border-muted-steel text-body leading-[2.375rem] text-muted-steel">02</span>
                  <div className="hidden h-px flex-1 bg-white/20 lg:block" />
                </div>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex h-[5.625rem] w-[5.625rem] items-center justify-center rounded-[1.25rem] bg-white">
                  {step3 && <Image src={step3} alt="" width={54} height={54} className="h-[3.375rem] w-[3.375rem]" aria-hidden="true" />}
                </div>
                <h3 className="mt-[2.5rem] text-card font-bold text-white">Profitez de l&apos;application</h3>
                <p className="mt-[1.125rem] text-body text-white">Consultez la FAQ pour toute question</p>
                <p className="mt-[1.375rem] max-w-[18.6375rem] text-body text-white">
                  Profitez de notre application et partagez
                  <br className="hidden lg:block" />
                  {" "}votre expérience incroyable.
                </p>
                <div className="mt-[2.08625rem] flex w-full max-w-[22.5rem] items-center">
                  <div className="hidden h-px flex-1 bg-white/20 lg:block" />
                  <span className="mx-auto flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-full border border-muted-steel text-body leading-[2.375rem] text-muted-steel">03</span>
                  <div className="hidden flex-1 lg:block" />
                </div>
              </div>
            </div>

            <div className="mt-[2.3125rem] flex justify-center pb-10 lg:pb-[3.024375rem]">
              <Link
                href={SITE.storeUrls.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[2.75rem] w-[15.755rem] items-center justify-center rounded-full bg-brand text-button font-bold text-white transition-colors hover:bg-brand-deep"
              >
                Commencez maintenant
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
