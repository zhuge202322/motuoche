import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Factory, PackageCheck, Ship, Warehouse } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import InquiryForm from "@/components/site/InquiryForm";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { capabilityItems, getGalleryItems, supplySteps } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function FactoryPage() {
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const factoryImage = pickMedia(media, "factory_yard_image", "/site-assets/company/factory-yard.jpg");
  const warehouseImage = pickMedia(media, "warehouse_image", "/site-assets/company/warehouse.jpg");
  const africaImage = pickMedia(media, "africa_factory_image", "/site-assets/company/africa-factory.jpg");
  const gallery = getGalleryItems(media);

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="relative overflow-hidden bg-slate-950">
        <Image src={factoryImage} alt="Motorcycle factory yard" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">Factory and supply capability</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Sourcing, assembly experience, warehouse supply, and export support</h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            Walton company materials show real factory, warehouse, production, quality inspection, East Africa assembly,
            and dealer market development experience behind the product catalog.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/gallery" className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-500">
              View real photos <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="rounded border border-white/45 px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-slate-950">
              Discuss supply plan
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-4">
          {[
            ["Factory visits", "Supplier and process selection across Chinese parts manufacturers.", Factory],
            ["Quality checks", "Material, processing, heat treatment, packaging, model code, and loading checks.", BadgeCheck],
            ["Warehouse supply", "Parts stocking, carton planning, mixed order support, and shipment preparation.", Warehouse],
            ["Export planning", "Wholesale, CKD/OEM, distributor, and market-specific product support.", Ship],
          ].map(([title, text, Icon]: any) => (
            <div key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="mb-4 h-6 w-6 text-emerald-700" />
              <h3 className="font-black text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Operational advantages</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Practical checks from product selection to loading</h2>
            <div className="mt-7 grid gap-3">
              {capabilityItems.map((item) => (
                <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="font-black text-slate-950">{item.title}</div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative min-h-[360px] overflow-hidden rounded-lg bg-slate-200 sm:row-span-2">
              <Image src={warehouseImage} alt="Motorcycle parts warehouse" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
            </div>
            <div className="relative min-h-[170px] overflow-hidden rounded-lg bg-slate-200">
              <Image src={africaImage} alt="East Africa factory" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
            </div>
            <div className="relative min-h-[170px] overflow-hidden rounded-lg bg-slate-200">
              <Image src="/site-assets/company/assembly-2.jpg" alt="Quality inspection" fill sizes="(min-width: 1024px) 25vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Order flow</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">A clear sourcing path for buyers</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Whether the buyer needs complete motorcycles, a list of spare parts, or a mixed shipment, the workflow starts with
              fitment and market confirmation before quote and order planning.
            </p>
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

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-amber-300">Real company material</p>
              <h2 className="mt-2 text-3xl font-black">Factory, warehouse, assembly, and market photos</h2>
            </div>
            <Link href="/gallery" className="inline-flex items-center gap-2 text-sm font-black text-amber-300 hover:text-amber-200">
              Gallery and videos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.slice(0, 8).map((item) => (
              <div key={item.src} className="relative min-h-52 overflow-hidden rounded-lg bg-slate-800">
                <Image src={item.src} alt={item.title} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-3 text-sm font-black">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-800 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Supply cooperation</p>
            <h2 className="mt-2 text-3xl font-black">Share your motorcycle or parts supply plan.</h2>
            <p className="mt-4 max-w-xl leading-7 text-emerald-50">
              Walton can help discuss complete motorcycle models, parts lists, warehouse stock, mixed order planning, and distributor support.
            </p>
            <PackageCheck className="mt-8 h-12 w-12 text-amber-300" />
          </div>
          <div className="rounded-lg bg-white p-5 text-slate-900 shadow-xl">
            <InquiryForm compact productName="Factory and supply cooperation" />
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
