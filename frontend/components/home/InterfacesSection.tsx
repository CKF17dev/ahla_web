"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { getInterfaceScreens, type InterfaceScreen } from "@/lib/api";

function wrap(index: number, length: number) {
  return ((index % length) + length) % length;
}

export function InterfacesSection() {
  const [screens, setScreens] = useState<InterfaceScreen[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let mounted = true;
    getInterfaceScreens()
      .then((data) => {
        if (mounted) {
          setScreens(data);
          setActive(data.length > 2 ? 2 : 0);
        }
      })
      .catch(() => {
        // API indisponible : pas d'images.
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (paused || screens.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((prev) => wrap(prev + 1, screens.length));
    }, 2600);
    return () => window.clearInterval(id);
  }, [paused, screens.length]);

  const getOffset = (index: number) => {
    const total = screens.length;
    if (total === 0) return 0;
    let offset = index - active;
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;
    return offset;
  };

  return (
    <section className="overflow-hidden bg-white pb-[3.125rem] pt-[2.5rem]">
      <Container size="wide" className="max-w-[118.125rem]">
        <h2 className="text-center text-display font-extrabold text-ink">
          Découvrez <span className="text-brand">les interfaces</span> de Ahla Finance
        </h2>
      </Container>

      <div
        className="mt-[2.1875rem]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div className="relative mx-auto h-[28rem] max-w-[118.125rem] origin-top scale-[0.62] sm:h-[34rem] sm:scale-[0.75] md:h-[40rem] md:scale-[0.9] lg:h-[44.4375rem] lg:scale-100">
          {screens.map((screen, index) => {
            const offset = getOffset(index);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = abs <= 2;

            const x =
              offset === 0
                ? 0
                : offset === -1
                  ? -22.65625
                  : offset === 1
                    ? 22.65625
                    : offset === -2
                      ? -46.40625
                      : 46.40625;

            const scale = isCenter ? 1 : 0.894;
            const z = 10 - abs;
            const opacity = visible ? 1 : 0;

            return (
              <button
                key={screen.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Afficher ${screen.alt ?? `l'interface ${index + 1}`}`}
                className="absolute left-1/2 top-1/2 origin-center transition-all duration-700 ease-in-out"
                style={{
                  width: "20.6875rem",
                  transform: `translate(-50%, -50%) translateX(${x}rem) scale(${scale})`,
                  zIndex: z,
                  opacity,
                  pointerEvents: visible ? "auto" : "none",
                }}
              >
                <Image
                  src={screen.image_url}
                  alt={screen.alt ?? `Interface Ahla Finance ${index + 1}`}
                  width={331}
                  height={711}
                  className={[
                    "block h-auto w-full rounded-[1.25rem] border-black object-cover bg-white",
                    isCenter ? "border-[0.1875rem]" : "border-[0.125rem]",
                  ].join(" ")}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-[2.5rem] flex items-center justify-center gap-[0.625rem]" aria-label="Pagination des interfaces">
          {screens.map((screen, index) => (
            <button
              key={screen.id}
              type="button"
              aria-label={`Aller à l'interface ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => setActive(index)}
              className={[
                "h-[0.9375rem] w-[0.9375rem] rounded-full border border-brand transition-colors",
                active === index ? "bg-brand" : "bg-transparent",
              ].join(" ")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
