import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, Play } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import InquiryForm from "@/components/site/InquiryForm";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { getGalleryItems, getVideoItems } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const gallery = getGalleryItems(media);
  const videos = getVideoItems(media);
  const heroImage = gallery[0]?.src || "/site-assets/company/hongling-hero.jpg";

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="relative overflow-hidden bg-slate-950">
        <Image src={heroImage} alt="Walton company gallery" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">Gallery and videos</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Real company photos and video materials</h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            Browse factory, warehouse, assembly, quality inspection, East Africa development, dealer activity, and market visit
            materials used across the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#videos" className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-500">
              Watch Videos <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#photos" className="rounded border border-white/45 px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-slate-950">
              View Photos
            </Link>
          </div>
        </div>
      </section>

      <section id="videos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-wide text-emerald-700">{videos.length} videos</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950">Company video library</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {videos.map((video, index) => (
            <article key={video.src} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-video bg-slate-950">
                <video src={video.src} controls preload={index === 0 ? "metadata" : "none"} className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center gap-3 p-5">
                <span className="rounded bg-emerald-700 p-2 text-white"><Play className="h-4 w-4" /></span>
                <div>
                  <h3 className="font-black text-slate-950">{video.title}</h3>
                  <p className="text-sm text-slate-600">Embedded from project company video materials.</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="photos" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">{gallery.length} photos</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Factory, warehouse, and market photos</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item, index) => (
              <article key={item.src} className={`group relative overflow-hidden rounded-lg bg-slate-200 ${index === 0 || index === 5 ? "min-h-[420px] lg:row-span-2" : "min-h-64"}`}>
                <Image src={item.src} alt={item.title} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-4 text-white">
                  <div className="flex items-center gap-2 text-sm font-black">
                    <Camera className="h-4 w-4 text-amber-300" />
                    {item.title}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-800 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Need details?</p>
            <h2 className="mt-2 text-3xl font-black">Ask for product, factory, or supply information.</h2>
            <p className="mt-4 max-w-xl leading-7 text-emerald-50">
              Share your market, model, part list, and quantity so Walton can respond with the relevant product and supply details.
            </p>
          </div>
          <div className="rounded-lg bg-white p-5 text-slate-900 shadow-xl">
            <InquiryForm compact productName="Gallery and company information" />
          </div>
        </div>
      </section>

      <PublicFooter
        email={email}
        phone={phone}
        whatsapp={pickMedia(media, "company_whatsapp", phone)}
        address={pickMedia(media, "company_address", "Fuzhou, Fujian, China / East Africa service network")}
      />
    </main>
  );
}
