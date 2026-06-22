import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, MessageSquare, ShoppingCart } from "lucide-react";
import { isMotorcycleProduct } from "@/lib/site-content";

export type SiteProduct = {
  id: number;
  name: string;
  slug: string;
  short_description?: string;
  formula?: string;
  images?: { src: string; alt?: string }[];
  categories?: { name: string; slug: string }[];
  skus?: { price?: string; size?: string }[];
};

export default function ProductCard({ product, compact = false }: { product: SiteProduct; compact?: boolean }) {
  const image = product.images?.[0]?.src || "/site-assets/company/warehouse.jpg";
  const price = product.skus?.find((sku) => sku.price)?.price;
  const category = product.categories?.[0];
  const isMotorcycle = isMotorcycleProduct(product);
  const label = isMotorcycle ? "Motorcycle" : category?.name || "Motorcycle Part";

  return (
    <article className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/products/${product.slug}`} className="block">
        <div className={`relative bg-slate-100 ${isMotorcycle ? "aspect-[4/3]" : "aspect-square"}`}>
          <Image
            src={image}
            alt={product.images?.[0]?.alt || product.name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`${isMotorcycle ? "object-contain p-5" : "object-cover"} transition duration-300 group-hover:scale-105`}
          />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded bg-white/95 px-2.5 py-1 text-xs font-black uppercase tracking-wide text-slate-800 shadow-sm">
            {isMotorcycle ? <Bike className="h-3.5 w-3.5 text-emerald-700" /> : <MessageSquare className="h-3.5 w-3.5 text-emerald-700" />}
            {label}
          </span>
        </div>
      </Link>
      <div className={compact ? "p-4" : "p-5"}>
        <div className="mb-2 flex min-h-6 items-center justify-between gap-3">
          <span className="truncate text-xs font-black uppercase tracking-wide text-emerald-700">
            {product.skus?.[0]?.size || (isMotorcycle ? "Model inquiry" : "Fitment support")}
          </span>
          {price ? (
            <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-1 text-xs font-black text-amber-900">
              <ShoppingCart className="h-3.5 w-3.5" /> ${price}
            </span>
          ) : (
            <span className="rounded bg-slate-100 px-2 py-1 text-xs font-black text-slate-600">Quote</span>
          )}
        </div>
        <h3 className="line-clamp-2 min-h-12 text-base font-black text-slate-950">{product.name}</h3>
        {!compact && (
          <p
            className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600"
            dangerouslySetInnerHTML={{ __html: product.short_description || "Wholesale inquiry and retail order support available." }}
          />
        )}
        <Link
          href={`/products/${product.slug}`}
          className="mt-4 inline-flex items-center gap-2 text-sm font-black text-emerald-700 hover:text-emerald-800"
        >
          View detail <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
