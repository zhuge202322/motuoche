import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, CheckCircle2, Gauge, PackageCheck, Wrench } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import ProductCard from "@/components/site/ProductCard";
import InquiryForm from "@/components/site/InquiryForm";
import { getProductsData } from "@/lib/cms";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { isMotorcycleProduct } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function MotorcyclesPage() {
  const [media, products] = await Promise.all([getAllSiteMedia(), getProductsData("en")]);
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const heroImage = pickMedia(media, "hero_image", "/site-assets/company/hongling-hero.jpg");
  const motorcycles = products.filter((product: any) => isMotorcycleProduct(product));

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="relative overflow-hidden bg-slate-950">
        <Image src={heroImage} alt="HONLG motorcycle model" fill priority sizes="100vw" className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">HONLG motorcycles</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Complete motorcycle models for distributors and retail inquiries</h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            The motorcycle line covers 110cc, 125cc, 150cc, 200cc and 250cc HONLG models, with support for model configuration,
            CKD/OEM discussion, spare parts matching, and market-specific inquiries.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#models" className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-500">
              View Models <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="rounded border border-white/45 px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-slate-950">
              Request Configuration
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            ["110cc-250cc", "Practical model range", Gauge],
            ["CKD/OEM", "Cooperation inquiry support", PackageCheck],
            ["Parts Match", "Spare parts supply linked", Wrench],
            ["Distributor", "Wholesale and market supply", Bike],
          ].map(([title, text, Icon]: any) => (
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

      <section id="models" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">{motorcycles.length} motorcycle models</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">HONLG model range</h2>
          </div>
          <Link href="/products?category=motorcycles" className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800">
            Filter in catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {motorcycles.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Motorcycle buying workflow</p>
            <h2 className="mt-2 text-3xl font-black">Tell us the market, road use, displacement, and order mode.</h2>
            <div className="mt-6 grid gap-3">
              {[
                "Choose 110cc, 125cc, 150cc, 200cc or 250cc model direction.",
                "Confirm model configuration, packing mode, quantity, and destination.",
                "Match spare parts, after-sales stock, and follow-up supply needs.",
                "Discuss CKD/OEM cooperation or distributor order plan.",
              ].map((item) => (
                <div key={item} className="flex gap-3 text-sm font-semibold leading-6 text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-white p-5 text-slate-900">
            <InquiryForm compact productName="HONLG motorcycles" />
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
