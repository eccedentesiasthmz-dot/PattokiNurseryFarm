"use client";

import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type Props = Omit<ImageProps, "src"> & {
  src: string;
};

/** Supports https, /uploads, and data: URLs (Netlify DB fallback). */
export function SmartImage({ src, alt, className, fill, ...rest }: Props) {
  const isData = src.startsWith("data:");
  const isLocal = src.startsWith("/");

  if (isData) {
    if (fill) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={cn("absolute inset-0 h-full w-full", className)}
        />
      );
    }
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className={className} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      unoptimized={isLocal}
      {...rest}
    />
  );
}
