"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { NAV_LINKS, SITE } from "@/lib/site";
import { img, useSiteImages } from "@/lib/useSiteImages";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const images = useSiteImages();
  const logo = img(images, "logo.main");
  const pathname = usePathname();

  // Menu mobile : Échap ou clic en dehors du header referme le panneau.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 h-[6.761875rem] bg-white backdrop-blur-[0.3125rem]"
    >
      <Container size="narrow">
        <div className="flex h-[6.699375rem] items-center">
          <Link
            href="/"
            aria-label="Ahla Finance — Accueil"
            className="flex h-[4.1875rem] w-[8.125rem] shrink-0 items-center"
          >
            {logo ? (
              <Image
                src={logo}
                alt="Ahla Finance"
                width={130}
                height={57}
                priority
                className="h-[3.5625rem] w-[8.125rem]"
              />
            ) : (
              <span className="text-nav font-bold text-brand">Ahla Finance</span>
            )}
          </Link>

          <nav aria-label="Navigation principale" className="ml-auto hidden h-full lg:block">
            <ul className="flex h-full items-stretch">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.href} className="flex">
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "flex items-center px-3 text-nav font-semibold transition-colors hover:text-brand",
                        active ? "text-brand" : "text-ink",
                      ].join(" ")}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="ml-[1.875rem] flex items-center">
                <Link
                  href={SITE.storeUrls.googlePlay}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[2.824375rem] w-[10.8475rem] items-center justify-center rounded-full bg-brand text-nav font-semibold text-white transition-colors hover:bg-brand-deep"
                >
                  Téléchargez
                </Link>
              </li>
            </ul>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="ml-auto flex h-11 w-11 items-center justify-center rounded-md text-ink lg:hidden"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              className="h-6 w-6"
            >
              {open ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div id="menu-mobile" className="border-t border-black/5 lg:hidden">
          <Container size="narrow">
            <nav aria-label="Navigation mobile">
              <ul className="flex flex-col py-2">
                {NAV_LINKS.map((link) => {
                  const active = isActivePath(pathname, link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={[
                          "block py-3 text-nav font-semibold",
                          active ? "text-brand" : "text-ink",
                        ].join(" ")}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href={SITE.storeUrls.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mb-5 mt-2 flex h-[2.824375rem] items-center justify-center rounded-full bg-brand text-nav font-semibold text-white"
              >
                Téléchargez
              </Link>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
