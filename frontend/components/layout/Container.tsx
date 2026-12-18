import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerSize = "narrow" | "default" | "wide" | "blog";

/* Largeurs de la maquette : 1140 / 1170 / 1370 / 1766 px, en rem (÷16). */
const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-[71.25rem]",
  default: "max-w-[73.125rem]",
  wide: "max-w-[85.625rem]",
  blog: "max-w-[110.375rem]",
};

export function Container({
  size = "default",
  className,
  children,
}: {
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full px-5 3xl:px-0">
      <div className={cn("mx-auto w-full", sizeClasses[size], className)}>
        {children}
      </div>
    </div>
  );
}
