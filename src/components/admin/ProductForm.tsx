"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, Plus, Save, Trash2, Upload, X } from "lucide-react";
import RichEditor from "./RichEditor";
import MultiImageUploader, { ImageItem } from "./MultiImageUploader";
import TranslationTabs, { TranslationLocale } from "./TranslationTabs";
import { slugify } from "@/lib/slug";

type Category = { id: number; name: string };
type LocaleStrings = Record<TranslationLocale, string>;

export type SkuItem = {
  id?: number;
  tempId?: string;
  name: string;
  nameFr?: string;
  nameEs?: string;
  nameAr?: string;
  image: string;
  images?: ImageItem[];
  price?: string;
  size?: string;
};

type Props = {
  mode: "create" | "edit";
  productId?: number;
  initial?: {
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    specs?: string;
    specsPdf?: string;
    formula?: string;
    formulaPdf?: string;
    featured?: boolean;
    images: ImageItem[];
    categoryIds: number[];
    skus?: SkuItem[];
    translations?: {
      name: LocaleStrings;
      shortDescription: LocaleStrings;
      description: LocaleStrings;
      specs?: LocaleStrings;
      formula?: LocaleStrings;
    };
  };
  categories: Category[];
};

const emptyLocale = (): LocaleStrings => ({ fr: "", es: "", ar: "" });

export default function ProductForm({ mode, productId, initial, categories }: Props) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [shortDescription, setShortDescription] = useState(initial?.shortDescription || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [specs, setSpecs] = useState(initial?.specs || "");
  const [specsPdf, setSpecsPdf] = useState(initial?.specsPdf || "");
  const [formula, setFormula] = useState(initial?.formula || "");
  const [formulaPdf, setFormulaPdf] = useState(initial?.formulaPdf || "");
  const [featured, setFeatured] = useState(Boolean(initial?.featured));
  const [images, setImages] = useState<ImageItem[]>(initial?.images || []);
  const [categoryIds, setCategoryIds] = useState<number[]>(initial?.categoryIds || []);
  const [skus, setSkus] = useState<SkuItem[]>(
    initial?.skus?.map((sku) => ({
      ...sku,
      tempId: sku.id?.toString() || crypto.randomUUID(),
    })) || [],
  );
  const [nameI18n, setNameI18n] = useState<LocaleStrings>(initial?.translations?.name || emptyLocale());
  const [shortDescI18n, setShortDescI18n] = useState<LocaleStrings>(initial?.translations?.shortDescription || emptyLocale());
  const [descI18n, setDescI18n] = useState<LocaleStrings>(initial?.translations?.description || emptyLocale());
  const [specsI18n, setSpecsI18n] = useState<LocaleStrings>(initial?.translations?.specs || emptyLocale());
  const [formulaI18n, setFormulaI18n] = useState<LocaleStrings>(initial?.translations?.formula || emptyLocale());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function onNameChange(value: string) {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function updateLocale(setter: (value: LocaleStrings) => void, current: LocaleStrings) {
    return (locale: TranslationLocale, value: string) => setter({ ...current, [locale]: value });
  }

  function toggleCategory(id: number) {
    setCategoryIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function addSku() {
    setSkus((prev) => [
      ...prev,
      {
        tempId: crypto.randomUUID(),
        name: "",
        nameFr: "",
        nameEs: "",
        nameAr: "",
        image: "",
        images: [],
        price: "",
        size: "",
      },
    ]);
  }

  function updateSku(tempId: string, key: keyof SkuItem, value: unknown) {
    setSkus((prev) => prev.map((sku) => (sku.tempId === tempId ? { ...sku, [key]: value } : sku)));
  }

  function removeSku(tempId: string) {
    setSkus((prev) => prev.filter((sku) => sku.tempId !== tempId));
  }

  async function uploadPdf(file: File, setter: (url: string) => void) {
    const data = new FormData();
    data.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: data });
    if (!res.ok) {
      alert("PDF upload failed");
      return;
    }
    const payload = await res.json();
    setter(payload.url);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const url = mode === "create" ? "/api/admin/products" : `/api/admin/products/${productId}`;
      const method = mode === "create" ? "POST" : "PUT";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug,
          shortDescription,
          description,
          specs,
          specsPdf,
          formula,
          formulaPdf,
          images,
          categoryIds,
          featured,
          skus: skus.map((sku) => ({
            name: sku.name,
            nameFr: sku.nameFr || "",
            nameEs: sku.nameEs || "",
            nameAr: sku.nameAr || "",
            image: sku.images?.[0]?.src || sku.image || "",
            images: sku.images?.map((image) => image.src) || [],
            price: sku.price || "",
            size: sku.size || "",
          })),
          nameFr: nameI18n.fr,
          nameEs: nameI18n.es,
          nameAr: nameI18n.ar,
          shortDescriptionFr: shortDescI18n.fr,
          shortDescriptionEs: shortDescI18n.es,
          shortDescriptionAr: shortDescI18n.ar,
          descriptionFr: descI18n.fr,
          descriptionEs: descI18n.es,
          descriptionAr: descI18n.ar,
          specsFr: specsI18n.fr,
          specsEs: specsI18n.es,
          specsAr: specsI18n.ar,
          formulaFr: formulaI18n.fr,
          formulaEs: formulaI18n.es,
          formulaAr: formulaI18n.ar,
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        setError(payload.error || "Save failed");
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/admin/products" className="inline-flex items-center gap-2 font-medium text-slate-600 hover:text-slate-800">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 font-bold text-white shadow hover:opacity-90 disabled:opacity-50"
        >
          <Save className="h-4 w-4" /> {busy ? "Saving..." : mode === "create" ? "Create" : "Update"}
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        <Field label="Name *">
          <input
            required
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          />
        </Field>
        <Field label="Slug *">
          <input
            required
            value={slug}
            onChange={(event) => {
              setSlug(event.target.value);
              setSlugTouched(true);
            }}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 font-mono text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
          />
          <p className="mt-1 text-xs text-slate-500">Public URL: /products/{slug || "..."}</p>
        </Field>
        <Field label="Categories">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = categoryIds.includes(category.id);
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-brand-primary bg-brand-primary text-white"
                      : "border-slate-200 bg-white text-slate-600 hover:border-brand-primary"
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
            {categories.length === 0 && <span className="text-sm text-slate-400">No categories yet.</span>}
          </div>
        </Field>
        <label className="flex cursor-pointer items-center gap-3 border-t border-slate-100 pt-4">
          <input
            type="checkbox"
            checked={featured}
            onChange={(event) => setFeatured(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary/20"
          />
          <span>
            <span className="block text-sm font-bold text-slate-700">Top product</span>
            <span className="block text-xs text-slate-500">Show this product in the homepage featured products section.</span>
          </span>
        </label>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <h3 className="mb-3 text-sm font-bold text-slate-700">Product images</h3>
        <MultiImageUploader value={images} onChange={setImages} />
      </section>

      <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-700">Product SKUs</h3>
            <p className="mt-1 text-xs text-slate-500">Add variants, images, display prices, and sizes for checkout or quote requests.</p>
          </div>
          <button
            type="button"
            onClick={addSku}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary/10 px-3.5 py-1.5 text-xs font-bold text-brand-primary hover:bg-brand-primary/20"
          >
            <Plus className="h-4 w-4" /> Add SKU
          </button>
        </div>

        {skus.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 py-10 text-center text-xs text-slate-400">
            No SKUs yet. Add a SKU to enable variant display and PayPal checkout.
          </div>
        ) : (
          <div className="space-y-5">
            {skus.map((sku) => (
              <div key={sku.tempId} className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="text-sm font-extrabold text-slate-700">{sku.name || "New SKU"}</h4>
                  <button
                    type="button"
                    onClick={() => removeSku(sku.tempId!)}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" /> Delete
                  </button>
                </div>
                <MultiImageUploader value={sku.images || []} onChange={(list) => updateSku(sku.tempId!, "images", list)} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <SmallField label="Name (English) *">
                    <input required value={sku.name} onChange={(event) => updateSku(sku.tempId!, "name", event.target.value)} className="admin-input" />
                  </SmallField>
                  <SmallField label="Name (French)">
                    <input value={sku.nameFr || ""} onChange={(event) => updateSku(sku.tempId!, "nameFr", event.target.value)} className="admin-input" />
                  </SmallField>
                  <SmallField label="Name (Spanish)">
                    <input value={sku.nameEs || ""} onChange={(event) => updateSku(sku.tempId!, "nameEs", event.target.value)} className="admin-input" />
                  </SmallField>
                  <SmallField label="Name (Arabic)">
                    <input dir="rtl" value={sku.nameAr || ""} onChange={(event) => updateSku(sku.tempId!, "nameAr", event.target.value)} className="admin-input" />
                  </SmallField>
                  <SmallField label="Display price">
                    <input placeholder="12.99" value={sku.price || ""} onChange={(event) => updateSku(sku.tempId!, "price", event.target.value)} className="admin-input" />
                  </SmallField>
                  <SmallField label="Size / fitment">
                    <input placeholder="CG125 / CG150" value={sku.size || ""} onChange={(event) => updateSku(sku.tempId!, "size", event.target.value)} className="admin-input" />
                  </SmallField>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <EditorSection title="Short description">
        <RichEditor value={shortDescription} onChange={setShortDescription} minHeight={150} />
      </EditorSection>
      <EditorSection title="Full description">
        <RichEditor value={description} onChange={setDescription} minHeight={360} />
      </EditorSection>
      <EditorSection title="Specs and packaging">
        <RichEditor value={specs} onChange={setSpecs} minHeight={260} />
        <PdfUpload id="specs-pdf-upload" value={specsPdf} onUpload={(file) => uploadPdf(file, setSpecsPdf)} onRemove={() => setSpecsPdf("")} />
      </EditorSection>
      <EditorSection title="Formula, MSDS, or certificates">
        <RichEditor value={formula} onChange={setFormula} minHeight={220} />
        <PdfUpload id="formula-pdf-upload" value={formulaPdf} onUpload={(file) => uploadPdf(file, setFormulaPdf)} onRemove={() => setFormulaPdf("")} />
      </EditorSection>

      <TranslationTabs title="Translations (Product)">
        {(locale, isRtl) => (
          <>
            <Field label={`Name (${locale})`}>
              <input value={nameI18n[locale]} onChange={(event) => updateLocale(setNameI18n, nameI18n)(locale, event.target.value)} dir={isRtl ? "rtl" : "ltr"} className="admin-input" />
            </Field>
            <Field label={`Short description (${locale})`}>
              <textarea value={shortDescI18n[locale]} onChange={(event) => updateLocale(setShortDescI18n, shortDescI18n)(locale, event.target.value)} dir={isRtl ? "rtl" : "ltr"} rows={4} className="admin-input" />
            </Field>
            <Field label={`Full description (${locale})`}>
              <textarea value={descI18n[locale]} onChange={(event) => updateLocale(setDescI18n, descI18n)(locale, event.target.value)} dir={isRtl ? "rtl" : "ltr"} rows={6} className="admin-input" />
            </Field>
            <Field label={`Specs (${locale})`}>
              <textarea value={specsI18n[locale]} onChange={(event) => updateLocale(setSpecsI18n, specsI18n)(locale, event.target.value)} dir={isRtl ? "rtl" : "ltr"} rows={5} className="admin-input" />
            </Field>
            <Field label={`Formula / certificates (${locale})`}>
              <textarea value={formulaI18n[locale]} onChange={(event) => updateLocale(setFormulaI18n, formulaI18n)(locale, event.target.value)} dir={isRtl ? "rtl" : "ltr"} rows={5} className="admin-input" />
            </Field>
          </>
        )}
      </TranslationTabs>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-slate-700">{label}</label>
      {children}
    </div>
  );
}

function SmallField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold text-slate-600">{label}</span>
      {children}
    </label>
  );
}

function EditorSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="mb-3 text-sm font-bold text-slate-700">{title}</h3>
      {children}
    </section>
  );
}

function PdfUpload({
  id,
  value,
  onUpload,
  onRemove,
}: {
  id: string;
  value: string;
  onUpload: (file: File) => void;
  onRemove: () => void;
}) {
  return (
    <div className="mt-4 border-t border-slate-100 pt-4">
      <input
        id={id}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onUpload(file);
          event.target.value = "";
        }}
      />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => document.getElementById(id)?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
        >
          <Upload className="h-3.5 w-3.5" /> Upload PDF
        </button>
        {value && (
          <span className="inline-flex max-w-full items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
            <FileText className="h-4 w-4 shrink-0 text-emerald-600" />
            <a href={value} target="_blank" rel="noreferrer" className="truncate hover:text-brand-primary hover:underline">
              {value.split("/").pop()}
            </a>
            <button type="button" onClick={onRemove} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-rose-600">
              <X className="h-3.5 w-3.5" />
            </button>
          </span>
        )}
      </div>
    </div>
  );
}
