"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { FOOTER_NAV_LINKS, SITE } from "@/lib/site";
import { img, useSiteImages } from "@/lib/useSiteImages";

function FooterHeading({ children }: { children: string }) {
  return (
    <div>
      <h2 className="text-[1.125rem] font-semibold leading-[1.35rem] text-white">{children}</h2>
      <span className="mt-[0.5rem] block h-[0.125rem] w-[1.875rem] bg-gradient-to-r from-[#4f46e5] to-[#818cf8]" />
    </div>
  );
}

export function Footer() {
  const images = useSiteImages();
  const logo = img(images, "logo.white");
  const badgeGooglePlay = img(images, "badge.google_play");
  const badgeAppStore = img(images, "badge.app_store");

  return (
    <footer className="bg-footer text-footer-link">
      <Container size="narrow">
        <div className="grid grid-cols-1 gap-y-[3.125rem] pt-[5rem] md:grid-cols-2 md:gap-x-10 xl:grid-cols-[28.59375rem_10.3125rem_16.40625rem_10.3125rem] xl:gap-x-[1.875rem]">
          {/* Marque + newsletter */}
          <div>
            <Link href="/" aria-label="Ahla Finance — Accueil" className="block w-[16.25rem]">
              {logo ? (
                <Image
                  src={logo}
                  alt="Ahla Finance"
                  width={260}
                  height={116}
                  className="block h-[7.25rem] w-[16.25rem]"
                />
              ) : (
                <span className="text-[1.75rem] font-bold text-white">Ahla Finance</span>
              )}
            </Link>

            <p className="mt-[1.5625rem] max-w-[25.734375rem] text-footer-base text-footer-link">
              Nous créons des expériences digitales innovantes pour les entreprises
              visionnaires.
            </p>

            <h2 className="mt-[1.875rem] text-card font-medium text-white">Restez informé</h2>

            <NewsletterForm />
          </div>

          {/* Navigation */}
          <div>
            <FooterHeading>Navigation</FooterHeading>
            <ul className="mt-[1.0625rem] space-y-[1.043125rem]">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-footer-nav text-footer-link hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-[1.0625rem] space-y-[1.25rem]">
              <li className="flex items-center">
                <span className="flex h-[2.1875rem] w-[2.1875rem] shrink-0 items-center justify-center rounded-[1.09375rem] bg-white/5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#818cf8"
                    aria-hidden="true"
                    className="h-[1rem] w-[1rem]"
                  >
                    <path d="M2 4.5A2.5 2.5 0 0 1 4.5 2h15A2.5 2.5 0 0 1 22 4.5v15a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 19.5v-15Zm2.4.2 7.6 5.9 7.6-5.9H4.4Zm15.6 1.6-7.6 5.9a1 1 0 0 1-1.2 0L3.6 6.3v13.2a.9.9 0 0 0 .9.9h15a.9.9 0 0 0 .9-.9V6.3Z" />
                  </svg>
                </span>
                <a
                  href={`mailto:${SITE.email}`}
                  className="ml-[0.9375rem] text-body text-footer-link hover:text-white"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center">
                <span className="flex h-[2.1875rem] w-[2.1875rem] shrink-0 items-center justify-center rounded-[1.09375rem] bg-white/5">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="#818cf8"
                    aria-hidden="true"
                    className="h-[1rem] w-[1rem]"
                  >
                    <path d="M6.6 2h3.2a1 1 0 0 1 1 .8l.8 3.2a1 1 0 0 1-.3.9L9.6 8.6a12.8 12.8 0 0 0 5.8 5.8l1.7-1.7a1 1 0 0 1 .9-.3l3.2.8a1 1 0 0 1 .8 1v3.2a1.6 1.6 0 0 1-1.8 1.6A17.6 17.6 0 0 1 5 4.2 1.6 1.6 0 0 1 6.6 2Z" />
                  </svg>
                </span>
                <a
                  href={`tel:${SITE.phoneHref}`}
                  className="ml-[0.9375rem] text-body text-footer-link hover:text-white"
                >
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Application mobile */}
          <div>
            <FooterHeading>Application Mobile</FooterHeading>
            <ul className="mt-[1.0625rem] space-y-[1.25rem]">
              <li>
                <a
                  href={SITE.storeUrls.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Télécharger Ahla Finance sur Google Play"
                  className="inline-block"
                >
                  {badgeGooglePlay && (
                    <Image
                      src={badgeGooglePlay}
                      alt="Disponible sur Google Play"
                      width={300}
                      height={88}
                      className="h-[2.375rem] w-[8.095625rem] rounded-[0.375rem]"
                    />
                  )}
                </a>
              </li>
              <li>
                <a
                  href={SITE.storeUrls.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Télécharger Ahla Finance sur l'App Store"
                  className="inline-block"
                >
                  {badgeAppStore && (
                    <Image
                      src={badgeAppStore}
                      alt="Télécharger dans l'App Store"
                      width={300}
                      height={86}
                      className="h-[2.375rem] w-[8.284375rem] rounded-[0.375rem]"
                    />
                  )}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Barre du bas */}
      <div className="mt-[3.79875rem] border-t border-white/5">
        <Container size="narrow">
          <div className="grid grid-cols-1 items-center gap-4 py-6 lg:h-[5.375rem] lg:grid-cols-[1fr_auto_1fr] lg:py-0">
            <p className="text-meta text-footer-muted lg:justify-self-start">
              © 2025 Tous droits réservés
            </p>

            <div className="lg:justify-self-center">
              <SocialLinks />
            </div>

            <p className="text-meta text-footer-muted lg:justify-self-end">
              By{" "}
              <a
                href={SITE.author.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-footer-link hover:text-white"
              >
                {SITE.author.label}
              </a>
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
