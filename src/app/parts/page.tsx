import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes, Cable, Cog, Gauge, PackageSearch } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import ProductCard from "@/components/site/ProductCard";
import InquiryForm from "@/components/site/InquiryForm";
import { getCategoriesData, getProductsData } from "@/lib/cms";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { isMotorcycleProduct } from "@/lib/site-content";

export const dynamic = "force-dynamic";

const categoryIcons: Record<string, any> = {
  "engine-parts": Cog,
  "control-electrical": Cable,
  "transmission-drive": Gauge,
  "general-accessories": Boxes,
};

export default async function PartsPage() {
  const [media, categories, products] = await Promise.all([
    getAllSiteMedia(),
    getCategoriesData("en"),
    getProductsData("en"),
  ]);
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const heroImage = pickMedia(media, "warehouse_image", "/site-assets/company/warehouse.jpg");
  const partsCategories = categories.filter((category: any) => category.slug !== "motorcycles");
  const parts = products.filter((product: any) => !isMotorcycleProduct(product));

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="relative overflow-hidden bg-slate-950">
        <Image src={heroImage} alt="Motorcycle parts warehouse" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">Motorcycle spare parts</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Full parts catalog for repair shops, distributors, and overseas warehouses</h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            Browse engine parts, control and electrical parts, transmission, frame and drive parts, and general components.
            Send model, part code, photo, quantity, and destination for fast fitment confirmation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#categories" className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-500">
              Browse Categories <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/products?type=parts" className="rounded border border-white/45 px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-slate-950">
              All Parts
            </Link>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">{parts.length} parts listed</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Parts categories</h2>
          </div>
          <Link href="/products?type=parts" className="inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800">
            Search all parts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {partsCategories.map((category: any) => {
            const Icon = categoryIcons[category.slug] || PackageSearch;
            const categoryProducts = parts.filter((product: any) => product.categories?.some((item: any) => item.slug === category.slug));

            return (
              <section key={category.slug} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <Link href={`/products?category=${category.slug}`} className="group grid min-h-64 md:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-56 bg-slate-100">
                    <Image src={category.image?.src || "/site-assets/company/warehouse.jpg"} alt={category.name} fill sizes="(min-width: 768px) 35vw, 100vw" className="object-cover transition group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-between p-6">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded bg-emerald-50 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-emerald-800">
                        <Icon className="h-4 w-4" />
                        {category.count} items
                      </span>
                      <h3 className="mt-4 text-2xl font-black text-slate-950">{category.name}</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {categoryProducts.slice(0, 6).map((product: any) => (
                          <span key={product.id} className="rounded bg-slate-100 px-2 py-1 text-xs font-bold text-slate-600">
                            {product.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-black text-emerald-700">
                      Open category <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </section>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Fast-moving items</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950">Representative spare parts</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {parts.slice(0, 12).map((product: any) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-emerald-800 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Parts sourcing request</p>
            <h2 className="mt-2 text-3xl font-black">Send photos, model codes, or a mixed parts list.</h2>
            <p className="mt-4 max-w-xl leading-7 text-emerald-50">
              Walton can help confirm part fitment, packaging, carton quantity, retail-ready SKU needs, and mixed container planning.
            </p>
          </div>
          <div className="rounded-lg bg-white p-5 text-slate-900 shadow-xl">
            <InquiryForm compact productName="Motorcycle parts" />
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
