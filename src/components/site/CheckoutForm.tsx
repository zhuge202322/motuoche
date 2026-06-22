"use client";

import { useMemo, useState } from "react";
import { CreditCard } from "lucide-react";

type Sku = {
  id: number;
  name: string;
  price?: string;
  size?: string;
};

export default function CheckoutForm({
  productId,
  productName,
  skus,
}: {
  productId: number;
  productName: string;
  skus: Sku[];
}) {
  const pricedSkus = skus.filter((sku) => sku.price);
  const [skuId, setSkuId] = useState(pricedSkus[0]?.id || skus[0]?.id || 0);
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const selectedSku = useMemo(() => skus.find((sku) => sku.id === skuId), [skuId, skus]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");

    const payload = {
      ...Object.fromEntries(new FormData(e.currentTarget).entries()),
      productId,
      skuId,
      quantity,
    };

    try {
      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to create order.");
        return;
      }
      if (data.approvalUrl) {
        window.location.href = data.approvalUrl;
        return;
      }
      setNotice(data.message || `Order ${data.orderNumber} saved.`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div>
        <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">Product</label>
        <input value={productName} readOnly className="w-full rounded border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700" />
      </div>
      <div className="grid gap-3 sm:grid-cols-[1fr_100px]">
        <div>
          <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">SKU</label>
          <select
            value={skuId}
            onChange={(e) => setSkuId(Number(e.target.value))}
            className="w-full rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700"
          >
            {skus.map((sku) => (
              <option key={sku.id} value={sku.id}>
                {sku.name}{sku.price ? ` - $${sku.price}` : ""}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-black uppercase tracking-wide text-slate-500">Qty</label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="w-full rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700"
          />
        </div>
      </div>
      {selectedSku?.price && (
        <p className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-black text-amber-900">
          Estimated total: ${(Number(selectedSku.price) * quantity).toFixed(2)}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="customerName" required placeholder="Name" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
        <input name="customerEmail" required type="email" placeholder="Email" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="customerPhone" placeholder="Phone / WhatsApp" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
        <input name="country" placeholder="Country" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      </div>
      <textarea name="address" rows={3} placeholder="Shipping address" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      <textarea name="notes" rows={2} placeholder="Order note" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      {notice && <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">{notice}</p>}
      {error && <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={busy || !selectedSku?.price}
        className="inline-flex items-center justify-center gap-2 rounded bg-amber-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <CreditCard className="h-4 w-4" /> {busy ? "Creating order..." : "Pay with PayPal"}
      </button>
    </form>
  );
}
