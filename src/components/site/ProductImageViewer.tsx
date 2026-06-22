"use client";

import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type ProductImage = {
  src: string;
  alt?: string;
};

type ProductImageViewerProps = {
  images: ProductImage[];
  productName: string;
  isMotorcycle?: boolean;
};

export default function ProductImageViewer({ images, productName, isMotorcycle }: ProductImageViewerProps) {
  const safeImages = useMemo(() => images.filter((image) => image?.src), [images]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [productName]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!safeImages.length) return null;

  const activeImage = safeImages[activeIndex] || safeImages[0];

  function openViewer(index: number) {
    setActiveIndex(index);
    setOpen(true);
  }

  return (
    <>
      <div className="relative">
        <button
          type="button"
          aria-label={`Enlarge ${productName} image`}
          onClick={() => openViewer(activeIndex)}
          className={`group relative block w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100 text-left ${isMotorcycle ? "aspect-[4/3]" : "aspect-square"}`}
        >
          <Image
            src={activeImage.src}
            alt={activeImage.alt || productName}
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={isMotorcycle ? "object-contain p-8" : "object-cover"}
          />
          <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
          <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded bg-slate-950/80 px-3 py-1.5 text-xs font-black text-white backdrop-blur">
            <ZoomIn className="h-3.5 w-3.5" />
            Click to enlarge
          </div>
        </button>
      </div>

      {safeImages.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {safeImages.slice(0, 4).map((image, index) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Show ${productName} image ${index + 1}`}
              onClick={() => setActiveIndex(index)}
              className={`relative aspect-square overflow-hidden rounded border bg-slate-100 ${index === activeIndex ? "border-emerald-700 ring-2 ring-emerald-700/20" : "border-slate-200"}`}
            >
              <Image src={image.src} alt={image.alt || productName} fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image viewer`}
          onClick={() => setOpen(false)}
        >
          <div className="mx-auto flex h-full max-w-7xl flex-col">
            <div className="mb-4 flex items-center justify-between text-white">
              <div className="text-sm font-bold">{productName}</div>
              <button
                type="button"
                aria-label="Close image viewer"
                onClick={(event) => {
                  event.stopPropagation();
                  setOpen(false);
                }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 hover:bg-white hover:text-slate-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid flex-1 gap-4 lg:grid-cols-[1fr_160px]">
              <button
                type="button"
                onClick={(event) => event.stopPropagation()}
                className="relative min-h-[60vh] overflow-hidden rounded-lg bg-black"
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt || productName}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </button>
              {safeImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3 overflow-y-auto lg:grid-cols-1">
                  {safeImages.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveIndex(index);
                      }}
                      className={`relative aspect-square overflow-hidden rounded border ${index === activeIndex ? "border-amber-300 ring-2 ring-amber-300/30" : "border-white/10"}`}
                    >
                      <Image src={image.src} alt={image.alt || productName} fill sizes="120px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
