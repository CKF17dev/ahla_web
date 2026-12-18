"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { SITE } from "@/lib/site";
import { getSiteStats, type SiteStat } from "@/lib/api";
import { img, useSiteImages } from "@/lib/useSiteImages";

const FALLBACK_STATS: SiteStat[] = [
  { id: 1, value: "0M+", label: "Utilisateurs", sort_order: 1 },
  { id: 2, value: "0+", label: "Avis", sort_order: 2 },
  { id: 3, value: "0+", label: "Pays", sort_order: 3 },
  { id: 4, value: "0M+", label: "Abonnés", sort_order: 4 },
];

export function AboutSection() {
  const images = useSiteImages();
  const phone = img(images, "about.phone");
  const photo = img(images, "about.photo");
  const wave = img(images, "about.wave");
  const [stats, setStats] = useState<SiteStat[]>(FALLBACK_STATS);

  useEffect(() => {
    let mounted = true;
    getSiteStats()
      .then((data) => {
        if (mounted && data.length > 0) setStats(data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const [s1, s2, s3, s4] = [stats[0], stats[1], stats[2], stats[3]];

  return (
    <section className="relative overflow-hidden bg-white pb-[3.125rem] pt-[3.125rem]">
      {wave && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[12rem] lg:h-[25.625rem]" aria-hidden="true">
          <Image src={wave} alt="" fill className="object-cover object-top" sizes="100vw" />
        </div>
      )}
      <Container size="default" className="relative">
        <div className="mx-auto max-w-[71.25rem]">
          <div className="flex justify-center">
            <span className="inline-flex h-[1.949375rem] items-center rounded-full bg-brand px-[1.25rem] text-body text-white">
              À propos de nous
            </span>
          </div>

          <h2 className="mx-auto mt-[0.2625rem] max-w-[60.264375rem] text-center text-display font-extrabold text-ink">
            Une interface fluide qui transforme les
            <br className="hidden lg:block" />
            {" "}visiteurs en <span className="text-brand">utilisateurs engagés</span>
          </h2>

          <div className="mt-[4.375rem] flex flex-col items-start gap-10 lg:flex-row lg:gap-0">
            {/* Stats (diamant) - 360px comme maquette */}
            <div className="mx-auto w-full max-w-[22.5rem] shrink-0 lg:mx-0 lg:w-[22.5rem]">
              {/* Mobile : grille simple */}
              <div className="mx-auto grid w-fit grid-cols-2 justify-items-center gap-6 lg:hidden">
                {stats.slice(0, 4).map((stat) => (
                  <StatCircle key={stat.id} value={stat.value} label={stat.label} />
                ))}
              </div>

              {/* Desktop : diamant exact maquette */}
              <div className="relative mx-auto hidden h-[33.75rem] w-[22.5rem] lg:block">
                {s1 && <div className="absolute left-[6.25rem] top-0"><StatCircle value={s1.value} label={s1.label} /></div>}
                {s2 && <div className="absolute left-[0.3125rem] top-[11.875rem]"><StatCircle value={s2.value} label={s2.label} /></div>}
                {s3 && <div className="absolute left-[12.1875rem] top-[11.875rem]"><StatCircle value={s3.value} label={s3.label} /></div>}
                {s4 && <div className="absolute left-[6.25rem] top-[23.75rem]"><StatCircle value={s4.value} label={s4.label} /></div>}
              </div>
            </div>

            {/* Téléphone */}
            <div className="mx-auto w-full max-w-[16.875rem] shrink-0 lg:mx-0 lg:ml-[4.6875rem]">
              {phone && (
                <Image src={phone} alt="Application Ahla Finance" width={270} height={550} className="h-auto w-[16.875rem]" />
              )}
            </div>

            {/* Texte + photo + CTA */}
            <div className="w-full lg:ml-[3.75rem] lg:w-[24.375rem]">
              <p className="text-body text-ink">
                Ahla Finance Digitale révolutionne les services
                <br className="hidden lg:block" />
                {" "}financiers au Tchad en offrant une plateforme
                <br className="hidden lg:block" />
                {" "}numérique simple et intuitive, permettant à
                <br className="hidden lg:block" />
                {" "}chaque utilisateur d’accéder aux services de
                <br className="hidden lg:block" />
                {" "}transfert d’argent, paiement mobile, change de
                <br className="hidden lg:block" />
                {" "}devises, et bien plus.
              </p>

              {photo && (
                <Image src={photo} alt="Utilisatrice de l'application Ahla Finance" width={275} height={164} className="mt-[2.38375rem] h-[10.255rem] w-[17.1875rem] rounded-[1.25rem] object-cover" />
              )}

              <Link
                href={SITE.storeUrls.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-[1.93625rem] inline-flex h-[2.75rem] w-[16.016875rem] items-center justify-center rounded-full bg-brand text-button font-bold uppercase tracking-normal text-white transition-colors hover:bg-brand-deep"
              >
                Essayer gratuitement
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function StatCircle({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex h-[10rem] w-[10rem] flex-col items-center justify-center rounded-full border border-brand bg-white">
      <span className="text-stat font-bold text-brand">{value}</span>
      <span className="mt-[0.25rem] text-[1.125rem] font-bold leading-[1.35rem] text-ink">
        {label}
      </span>
    </div>
  );
}
