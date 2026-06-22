import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bike,
  Boxes,
  CheckCircle2,
  Factory,
  PackageCheck,
  Play,
  Search,
  Warehouse,
} from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import HeroCarousel from "@/components/site/HeroCarousel";
import ProductCard from "@/components/site/ProductCard";
import InquiryForm from "@/components/site/InquiryForm";
import { getCategoriesData, getProductsData } from "@/lib/cms";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import {
  capabilityItems,
  companyStats,
  getGalleryItems,
  getVideoItems,
  isMotorcycleProduct,
  productLineCards,
  supplySteps,
} from "@/lib/site-content";
import type { LucideIcon } from "lucide-react";

export const dynamic = "force-dynamic";

const trustItems: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: "Motorcycles + Parts", text: "HONLG models and full spare parts catalog", Icon: Bike },
  { title: "Factory Sourcing", text: "Process, material, package, and fitment checks", Icon: Factory },
  { title: "Warehouse Supply", text: "Retail, wholesale carton, mixed container planning", Icon: Warehouse },
  { title: "Inquiry + PayPal", text: "B2B quote flow and online order workflow", Icon: PackageCheck },
];

export default async function Home() {
  const [media, categories, products] = await Promise.all([
    getAllSiteMedia(),
    getCategoriesData("en"),
    getProductsData("en"),
  ]);

  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const warehouseImage = pickMedia(media, "warehouse_image", "/site-assets/company/warehouse.jpg");
  const factoryImage = pickMedia(media, "factory_yard_image", "/site-assets/company/factory-yard.jpg");
  const gallery = getGalleryItems(media);
  const videos = getVideoItems(media);
  const heroSlides = [
    {
      src: pickMedia(media, "hero_image", "/site-assets/company/hongling-hero.jpg"),
      alt: "HONLG motorcycle hero",
      eyebrow: "B2B inquiry + B2C online order",
      title: "HONLG motorcycles and practical parts for global distributors.",
      text: "Walton connects Chinese motorcycle manufacturing resources with export buyers, repair channels, fleet users, East Africa market experience, and retail-ready online ordering.",
    },
    {
      src: pickMedia(media, "factory_yard_image", "/site-assets/company/factory-yard.jpg"),
      alt: "Motorcycle factory yard",
      eyebrow: "Factory sourcing and supply",
      title: "Built around actual motorcycle business experience.",
      text: "Company materials describe long-term motorcycle sales, repair service, factory sourcing, East Africa assembly, overseas warehouse cooperation, dealer activity, and after-sales supply work.",
    },
    {
      src: "/site-assets/company/assembly-line.jpg",
      alt: "Assembly line",
      eyebrow: "Production and quality control",
      title: "A practical supply platform for motorcycles and parts.",
      text: "The site supports distributor sourcing, spare parts wholesale, and retail checkout in one storefront built around real product and company materials.",
    },
    {
      src: "/site-assets/history/africa-assembly-opening.jpg",
      alt: "East Africa assembly opening",
      eyebrow: "Overseas market experience",
      title: "Experience that reaches from China to East Africa.",
      text: "Leadership, dealership, and assembly photos show the company’s hands-on network across factories, markets, and overseas project work.",
    },
  ];

  const motorcycles = products.filter((product: any) => isMotorcycleProduct(product));
  const parts = products.filter((product: any) => !isMotorcycleProduct(product));
  const partsCategories = categories.filter((category: any) => category.slug !== "motorcycles");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />

      <HeroCarousel slides={heroSlides} stats={companyStats} />

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {trustItems.map(({ title, text, Icon }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="rounded bg-white p-2 text-emerald-700 shadow-sm"><Icon className="h-5 w-5" /></span>
              <div>
                <div className="text-sm font-black text-slate-950">{title}</div>
                <div className="text-sm leading-5 text-slate-600">{text}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Two product lines</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Complete motorcycles and spare parts in one supply platform</h2>
          </div>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800">
            Open full catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {productLineCards.map((line) => (
            <Link key={line.title} href={line.href} className="group grid min-h-[320px] overflow-hidden rounded-lg border border-slate-200 bg-slate-950 md:grid-cols-[1fr_0.9fr]">
              <div className="relative min-h-64 bg-slate-100">
                <Image src={line.image} alt={line.title} fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-contain p-6 transition group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-between p-7 text-white">
                <div>
                  <div className="text-xs font-black uppercase tracking-wide text-amber-300">{line.label}</div>
                  <h3 className="mt-3 text-2xl font-black">{line.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-slate-300">{line.text}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-black text-amber-300">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-emerald-700">HONLG motorcycle models</p>
              <h2 className="mt-2 text-3xl font-black text-slate-950">110cc to 250cc model range</h2>
            </div>
            <Link href="/motorcycles" className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800">
              All motorcycles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {motorcycles.slice(0, 8).map((product: any) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Parts categories</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Full spare parts coverage for repair and distribution</h2>
          </div>
          <Link href="/parts" className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800">
            Browse parts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {partsCategories.map((category: any) => (
            <Link key={category.id} href={`/products?category=${category.slug}`} className="group relative min-h-64 overflow-hidden rounded-lg bg-slate-900">
              <Image src={category.image?.src || warehouseImage} alt={category.name} fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover opacity-75 transition group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded bg-emerald-500 px-2 py-1 text-xs font-black text-white">
                  <Boxes className="h-3.5 w-3.5" /> {category.count} items
                </div>
                <h3 className="text-lg font-black">{category.name}</h3>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {parts.slice(0, 8).map((product: any) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Factory, warehouse, market</p>
            <h2 className="mt-2 text-3xl font-black">Built around actual motorcycle business experience.</h2>
            <p className="mt-5 leading-7 text-slate-300">
              Company materials describe long-term motorcycle sales, repair service, factory sourcing, East Africa assembly,
              overseas warehouse cooperation, dealer activity, and after-sales supply work.
            </p>
            <div className="mt-7 grid gap-3">
              {capabilityItems.map((item) => (
                <div key={item.title} className="flex gap-3 border border-white/10 bg-white/5 p-4">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <div className="font-black">{item.title}</div>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[factoryImage, warehouseImage, "/site-assets/company/assembly-1.jpg", "/site-assets/company/market-team.jpg"].map((src, index) => (
              <div key={src} className={`relative overflow-hidden rounded-lg bg-slate-800 ${index === 0 ? "min-h-[360px] sm:row-span-2" : "min-h-[170px]"}`}>
                <Image src={src} alt="Walton factory and market" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Sourcing workflow</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">From model matching to shipment planning</h2>
            <p className="mt-4 leading-7 text-slate-600">
              The site supports both quick retail-style order requests and distributor sourcing discussions. Buyers can start
              from product detail pages, catalog search, or the inquiry form.
            </p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 rounded bg-emerald-700 px-5 py-3 text-sm font-black text-white hover:bg-emerald-800">
              Start a sourcing request <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {supplySteps.map((step, index) => (
              <div key={step} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-4 flex h-9 w-9 items-center justify-center rounded bg-emerald-700 text-sm font-black text-white">
                  {index + 1}
                </div>
                <p className="text-sm font-semibold leading-6 text-slate-700">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Video and real photos</p>
              <h2 className="mt-2 text-3xl font-black text-slate-950">Factory, warehouse, dealers, and market activity</h2>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800">
              Open gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-video bg-slate-900">
                <video src={videos[0]?.src} controls preload="metadata" className="h-full w-full object-cover" />
              </div>
              <div className="flex items-center gap-3 p-5">
                <span className="rounded bg-emerald-700 p-2 text-white"><Play className="h-4 w-4" /></span>
                <div>
                  <div className="font-black text-slate-950">{videos[0]?.title || "Factory production overview"}</div>
                  <div className="text-sm text-slate-600">Real company video material embedded in the website.</div>
                </div>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {gallery.slice(0, 4).map((item) => (
                <div key={item.src} className="relative min-h-44 overflow-hidden rounded-lg bg-slate-200">
                  <Image src={item.src} alt={item.title} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3 text-sm font-black text-white">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-emerald-800 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Start sourcing</p>
            <h2 className="mt-2 text-3xl font-black">Send a quote request for motorcycles, parts, or mixed orders.</h2>
            <p className="mt-4 max-w-xl leading-7 text-emerald-50">
              Tell us your model, quantity, country, product interest, and contact method. Walton will help confirm fitment,
              order mode, and next steps.
            </p>
            <div className="mt-6 grid gap-2 text-sm font-bold text-emerald-50">
              {["Complete motorcycle inquiry", "Spare parts wholesale quotation", "Retail SKU order support", "Factory and warehouse cooperation"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-amber-300" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-white p-5 text-slate-900 shadow-xl">
            <InquiryForm compact />
          </div>
        </div>
      </section>

      <Link
        href="/contact"
        className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded bg-amber-500 px-4 py-3 text-sm font-black text-slate-950 shadow-xl hover:bg-amber-400 md:inline-flex"
      >
        <Search className="h-4 w-4" />
        Quote
      </Link>

      <PublicFooter
        email={email}
        phone={phone}
        whatsapp={pickMedia(media, "company_whatsapp", phone)}
        address={pickMedia(media, "company_address", "Fuzhou, Fujian, China / East Africa service network")}
      />
    </main>
  );
}
