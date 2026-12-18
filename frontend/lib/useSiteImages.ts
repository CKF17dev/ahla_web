"use client";

import { useEffect, useState } from "react";
import { getSiteImages, type SiteImagesMap } from "@/lib/api";

let cached: SiteImagesMap | null = null;
let inflight: Promise<SiteImagesMap> | null = null;

export function useSiteImages() {
  const [images, setImages] = useState<SiteImagesMap>(cached ?? {});

  useEffect(() => {
    if (cached) {
      setImages(cached);
      return;
    }
    if (!inflight) {
      inflight = getSiteImages()
        .then((data) => {
          cached = data;
          return data;
        })
        .catch(() => {
          inflight = null;
          return {} as SiteImagesMap;
        });
    }
    inflight.then((data) => setImages(data));
  }, []);

  return images;
}

export function img(images: SiteImagesMap, key: string): string {
  return images[key]?.image_url ?? "";
}

export function alt(images: SiteImagesMap, key: string, fallback = ""): string {
  return images[key]?.alt ?? fallback;
}
