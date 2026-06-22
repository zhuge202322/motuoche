import Image from "next/image";
import Link from "next/link";
import { Bike, Boxes, Filter, Search } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import ProductCard from "@/components/site/ProductCard";
import { getCategoriesData, getProductsData } from "@/lib/cms";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { isMotorcycleProduct } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; type?: string; search?: string }>;
}) {
  const sp = await searchParams;
  const [media, categories, products] = await Promise.all([
    getAllSiteMedia(),
    getCategoriesData("en"),
    getProductsData("en"),
  ]);

  const selected = sp.category || "";
  const selectedType = sp.type || "";
  const search = (sp.search || "").trim().toLowerCase();

  const visible = products.filter((product: any) => {
    const motorcycle = isMotorcycleProduct(product);
    const categoryMatch = selected ? product.categories?.some((category: any) => category.slug === selected) : true;
    const typeMatch = selectedType === "motorcycles" ? motorcycle : selectedType === "parts" ? !motorcycle : true;
    const searchMatch = search
      ? [product.name, product.short_description, product.categories?.map((category: any) => category.name).join(" "), product.skus?.[0]?.size]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(search)
      : true;
    return categoryMatch && typeMatch && searchMatch;
  });

  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const heroImage = pickMedia(media, "warehouse_image", "/site-assets/company/warehouse.jpg");
  const motorcycleCount = products.filter((product: any) => isMotorcycleProduct(product)).length;
  const partsCount = products.length - motorcycleCount;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="relative overflow-hidden bg-slate-950">
        <Image src={heroImage} alt="Motorcycle products warehouse" fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">Catalog</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black text-white">Motorcycles and parts product catalog</h1>
          <p className="mt-3 max-w-2xl leading-7 text-slate-200">
            Search HONLG motorcycles, engine parts, transmission and frame parts, control and electrical parts, and general
            replacement components. Use inquiry for B2B orders or priced SKUs for PayPal checkout.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {[
              ["Total catalog", products.length, Boxes],
              ["Motorcycles", motorcycleCount, Bike],
              ["Parts", partsCount, Boxes],
            ].map(([label, value, Icon]: any) => (
              <div key={label} className="border border-white/15 bg-white/10 p-4 backdrop-blur">
                <Icon className="mb-3 h-5 w-5 text-amber-300" />
                <div className="text-2xl font-black">{value}</div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-300">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <form className="grid gap-3 lg:grid-cols-[1fr_auto]" action="/products">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                name="search"
                defaultValue={sp.search || ""}
                placeholder="Search model, part name, CG125, engine, battery..."
                className="h-11 w-full rounded border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-emerald-700"
              />
            </div>
            <button className="inline-flex h-11 items-center justify-center gap-2 rounded bg-emerald-700 px-5 text-sm font-black text-white hover:bg-emerald-800">
              <Search className="h-4 w-4" />
              Search Catalog
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[270px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-28">
          <div className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-wide text-slate-950">
            <Filter className="h-4 w-4 text-emerald-700" />
            Filters
          </div>
          <div className="grid gap-2">
            <Link href="/products" className={`rounded px-3 py-2 text-sm font-bold ${!selected && !selectedType ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-50"}`}>
              All products
            </Link>
            <Link href="/products?type=motorcycles" className={`rounded px-3 py-2 text-sm font-bold ${selectedType === "motorcycles" ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-50"}`}>
              Motorcycles
            </Link>
            <Link href="/products?type=parts" className={`rounded px-3 py-2 text-sm font-bold ${selectedType === "parts" ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-50"}`}>
              All parts
            </Link>
          </div>
          <div className="mt-5 border-t border-slate-200 pt-5">
            <div className="mb-2 text-xs font-black uppercase tracking-wide text-slate-500">Categories</div>
            <div className="grid gap-2">
              {categories.map((category: any) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.slug}`}
                  className={`rounded px-3 py-2 text-sm font-bold ${selected === category.slug ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-slate-50"}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span>{category.name}</span>
                    <span className="text-xs opacity-70">{category.count}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-emerald-700">{visible.length} products found</p>
              <h2 className="mt-1 text-2xl font-black text-slate-950">
                {selected ? categories.find((category: any) => category.slug === selected)?.name : selectedType === "motorcycles" ? "Motorcycles" : selectedType === "parts" ? "Motorcycle Parts" : "All Products"}
              </h2>
            </div>
            {(selected || selectedType || search) && (
              <Link href="/products" className="rounded border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 hover:border-emerald-700 hover:text-emerald-700">
                Clear filters
              </Link>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {visible.length === 0 && (
            <div className="rounded border border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
              No matching products yet. Send an inquiry and Walton can help confirm model or part fitment.
            </div>
          )}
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
