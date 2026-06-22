import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bike, CheckCircle2, ClipboardList, MessageSquare, PackageCheck, ShieldCheck } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import InquiryForm from "@/components/site/InquiryForm";
import CheckoutForm from "@/components/site/CheckoutForm";
import ProductImageViewer from "@/components/site/ProductImageViewer";
import { getProductBySlug } from "@/lib/cms";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { isMotorcycleProduct } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [media, product] = await Promise.all([
    getAllSiteMedia(),
    getProductBySlug(slug, "en"),
  ]);

  if (!product) notFound();

  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const images = product.images?.length ? product.images : [{ src: "/site-assets/company/warehouse.jpg", alt: product.name }];
  const skus = (product.skus || []).map((sku: any) => ({
    id: sku.id,
    name: sku.name,
    price: sku.price,
    size: sku.size,
  }));
  const isMotorcycle = isMotorcycleProduct(product);
  const firstSku = skus[0];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Link href={isMotorcycle ? "/motorcycles" : "/parts"} className="inline-flex items-center gap-2 text-sm font-black text-slate-600 hover:text-emerald-700">
            <ArrowLeft className="h-4 w-4" /> {isMotorcycle ? "Motorcycles" : "Parts"}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <ProductImageViewer images={images} productName={product.name} isMotorcycle={isMotorcycle} />
          </div>
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded bg-amber-100 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-amber-900">
                {isMotorcycle ? <Bike className="h-3.5 w-3.5" /> : <PackageCheck className="h-3.5 w-3.5" />}
                {isMotorcycle ? "Complete motorcycle" : "Spare part"}
              </span>
              {product.categories?.map((category: any) => (
                <Link key={category.slug} href={`/products?category=${category.slug}`} className="rounded bg-emerald-50 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-emerald-800">
                  {category.name}
                </Link>
              ))}
            </div>
            <h1 className="text-4xl font-black text-slate-950">{product.name}</h1>
            <div className="prose prose-slate mt-5 max-w-none" dangerouslySetInnerHTML={{ __html: product.short_description || "" }} />
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                [isMotorcycle ? "Model configuration" : "Fitment confirmation", firstSku?.size || "Send model details", ClipboardList],
                ["Wholesale inquiry", "Bulk quotation available", MessageSquare],
                ["Quality focus", "Visual, packing, and model checks", ShieldCheck],
                [firstSku?.price ? "Online checkout" : "Quote first", firstSku?.price ? `PayPal-ready SKU $${firstSku.price}` : "Confirm price by inquiry", PackageCheck],
              ].map(([title, text, Icon]: any) => (
                <div key={title} className="rounded-lg border border-slate-200 bg-white p-4">
                  <Icon className="mb-3 h-5 w-5 text-emerald-700" />
                  <div className="text-sm font-black text-slate-950">{title}</div>
                  <div className="mt-1 text-sm leading-5 text-slate-600">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50 py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-xl font-black text-slate-950">Request bulk quote</h2>
            <InquiryForm compact productId={product.id} productName={product.name} />
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
            <h2 className="mb-4 text-xl font-black text-slate-950">Online order</h2>
            <p className="mb-4 text-sm leading-6 text-slate-700">
              Priced SKUs can be ordered through the PayPal workflow. For motorcycles, large orders, or unpriced parts, send an inquiry first.
            </p>
            <CheckoutForm productId={product.id} productName={product.name} skus={skus} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl font-black text-slate-950">{isMotorcycle ? "Motorcycle supply notes" : "Parts supply notes"}</h2>
          <div className="prose prose-slate mt-4 max-w-none" dangerouslySetInnerHTML={{ __html: product.description || product.short_description || "" }} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-950">Specs and packaging</h2>
          <div className="prose prose-slate mt-4 max-w-none" dangerouslySetInnerHTML={{ __html: product.specs || "Contact us for model matching, carton quantity, and export packaging details." }} />
          {product.specsPdf && (
            <a href={product.specsPdf} target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded bg-emerald-700 px-4 py-2 text-sm font-black text-white">
              Download specs PDF
            </a>
          )}
          <div className="mt-6 grid gap-2">
            {(isMotorcycle
              ? ["Displacement and configuration confirmation", "CKD/OEM and distributor inquiry", "Spare parts matching before order"]
              : ["Model, photo, and part code confirmation", "Carton quantity and mixed container support", "Retail or wholesale order workflow"]
            ).map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" /> {item}
              </div>
            ))}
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
