"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function InquiryForm({
  productId,
  productName = "",
  skuName = "",
  compact = false,
}: {
  productId?: number;
  productName?: string;
  skuName?: string;
  compact?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");

    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          productId,
          productName,
          skuName,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Unable to submit inquiry.");
        return;
      }
      e.currentTarget.reset();
      setMessage("Inquiry sent. Our team will contact you soon.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "grid gap-3" : "grid gap-4"}>
      <select name="type" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700">
        <option value="quote">Wholesale quote</option>
        <option value="motorcycle">Motorcycle model inquiry</option>
        <option value="parts">Spare parts sourcing</option>
        <option value="retail">Retail / PayPal order help</option>
        <option value="factory">Factory or distributor cooperation</option>
      </select>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
        <input name="email" required type="email" placeholder="Email" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="company" placeholder="Company" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
        <input name="phone" placeholder="Phone / WhatsApp" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="country" placeholder="Country" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
        <input name="quantity" placeholder="Expected quantity" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700" />
      </div>
      <select name="preferredContact" className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700">
        <option value="email">Email</option>
        <option value="whatsapp">WhatsApp</option>
        <option value="phone">Phone</option>
      </select>
      <textarea
        name="message"
        required
        rows={compact ? 3 : 5}
        placeholder={productName ? `Tell us your requirements for ${productName}` : "Tell us what you need"}
        className="rounded border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-emerald-700"
      />
      {message && <p className="rounded border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">{message}</p>}
      {error && <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="inline-flex items-center justify-center gap-2 rounded bg-emerald-700 px-5 py-3 text-sm font-black text-white hover:bg-emerald-800 disabled:opacity-60"
      >
        <Send className="h-4 w-4" /> {busy ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
