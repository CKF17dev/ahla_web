"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getInterfaceScreens, type InterfaceScreen } from "@/lib/api";
import { img, useSiteImages } from "@/lib/useSiteImages";

export function HeroPhoneCarousel() {
  const [screens, setScreens] = useState<InterfaceScreen[]>([]);
  const [active, setActive] = useState(0);
  const siteImages = useSiteImages();
  const frame = img(siteImages, "hero.phone_frame");
  const starSm = img(siteImages, "hero.star_sm");
  const starSm2 = img(siteImages, "hero.star_sm_2");

  useEffect(() => {
    let mounted = true;
    getInterfaceScreens()
      .then((data) => {
        if (mounted) setScreens(data);
      })
      .catch(() => {
        // API indisponible : pas d'images.
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (screens.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % screens.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [screens.length]);

  return (
    <div className="relative mx-auto h-[41.37625rem] w-full max-w-[28.125rem]">
      {starSm2 && (
        <Image src={starSm2} alt="" width={20} height={20} className="absolute left-[0.4375rem] top-[30.594375rem] h-[1.25rem] w-[1.25rem]" aria-hidden="true" />
      )}
      <div className="absolute left-0 top-[8.925625rem] h-[23.75rem] w-[23.75rem] rounded-[1.875rem] bg-brand lg:left-0" />

      <div className="absolute left-[4.09375rem] top-0 z-[2] w-[18.75rem]">
        <div className="relative">
          {frame && (
            <Image
              src={frame}
              alt="Aperçu de l'application Ahla Finance"
              width={300}
              height={615}
              priority
              className="relative z-[2] block h-auto w-[18.75rem]"
            />
          )}
          <div className="absolute left-[0.625rem] top-[0.5rem] z-[1] h-[36.9rem] w-[17.5rem] overflow-hidden rounded-[1.75rem] bg-white">
            {screens.map((screen, index) => (
              <Image
                key={screen.id}
                src={screen.image_url}
                alt={screen.alt ?? ""}
                width={280}
                height={607}
                aria-hidden={index !== active}
                className={[
                  "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                  index === active ? "opacity-100" : "opacity-0",
                ].join(" ")}
              />
            ))}
          </div>
        </div>

        <div className="mt-[0.51125rem] flex items-center justify-center gap-[0.625rem]">
          {screens.map((screen, index) => (
            <button
              key={screen.id}
              type="button"
              aria-label={`Voir l'écran ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => setActive(index)}
              className={[
                "h-[0.9375rem] w-[0.9375rem] rounded-full border border-brand transition-colors",
                index === active ? "bg-brand" : "bg-transparent",
              ].join(" ")}
            />
          ))}
        </div>
      </div>

      {starSm && (
        <Image src={starSm} alt="" width={29} height={29} className="absolute right-0 top-[-0.613125rem] h-[1.8125rem] w-[1.8125rem]" aria-hidden="true" />
      )}
    </div>
  );
}
