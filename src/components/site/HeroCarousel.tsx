"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
};

type HeroCarouselProps = {
  slides: HeroSlide[];
  stats: { value: string; label: string }[];
};

const fallbackSlide: HeroSlide = {
  src: "/site-assets/company/hongling-hero.jpg",
  alt: "HONLG motorcycle supply",
  eyebrow: "B2B inquiry + B2C online order",
  title: "HONLG motorcycles and practical parts for global distributors.",
  text: "Walton connects Chinese motorcycle manufacturing resources with export buyers, repair channels, fleet users, East Africa market experience, and retail-ready online ordering.",
};

export default function HeroCarousel({ slides, stats }: HeroCarouselProps) {
  const items = slides.length ? slides : [fallbackSlide];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % items.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [items.length]);

  useEffect(() => {
    if (active > items.length - 1) {
      setActive(0);
    }
  }, [active, items.length]);

  const slide = items[active] || items[0];

  function goTo(index: number) {
    setActive((index + items.length) % items.length);
  }

  return (
    <section className="relative min-h-[calc(100svh-104px)] overflow-hidden bg-slate-950">
      {items.map((item, index) => (
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ${index === active ? "opacity-80" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/72 to-slate-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />

      <div className="relative mx-auto grid min-h-[calc(100svh-104px)] max-w-7xl content-center px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex rounded bg-amber-400 px-3 py-1 text-xs font-black uppercase tracking-wide text-slate-950">
            {slide.eyebrow}
          </div>
          <h1 className="max-w-3xl text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            {slide.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            {slide.text}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/motorcycles" className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-500">
              View Motorcycles <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/parts" className="inline-flex items-center gap-2 rounded border border-white/45 px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-slate-950">
              Browse Parts
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded border border-amber-300 px-5 py-3 text-sm font-black text-amber-200 hover:bg-amber-300 hover:text-slate-950">
              Send Inquiry
            </Link>
          </div>
        </div>

        <div className="mt-8 grid max-w-5xl grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="border border-white/15 bg-white/10 p-3 text-white backdrop-blur sm:p-4">
              <div className="text-xl font-black text-amber-300 sm:text-2xl">{item.value}</div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-200">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {items.length > 1 && (
        <>
          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2">
            {items.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Show hero slide ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-all ${index === active ? "w-8 bg-amber-300" : "w-2.5 bg-white/55 hover:bg-white"}`}
              />
            ))}
          </div>
          <div className="absolute bottom-5 right-4 hidden gap-2 sm:flex lg:right-8">
            <button
              type="button"
              aria-label="Previous hero image"
              onClick={() => goTo(active - 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-slate-950"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next hero image"
              onClick={() => goTo(active + 1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-slate-950"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
