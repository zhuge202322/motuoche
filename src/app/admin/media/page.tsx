"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Image, Link as LinkIcon, Mail, MessageSquare, Phone, RefreshCw, Save, Settings } from "lucide-react";
import MediaUploader from "@/components/admin/MediaUploader";

type SiteMediaItem = {
  id: number;
  key: string;
  label: string;
  url: string;
  kind: "image" | "video" | "text";
};

export default function MediaManagerPage() {
  const [items, setItems] = useState<SiteMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/media");
      if (!res.ok) throw new Error("Failed to load site settings.");
      setItems(await res.json());
    } catch (err: any) {
      setError(err.message || "Error loading settings.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function updateUrl(key: string, url: string | null) {
    setItems((prev) => prev.map((item) => (item.key === key ? { ...item, url: url || "" } : item)));
  }

  async function onSave() {
    setSaving(true);
    setSuccess(false);
    setError("");
    try {
      const res = await fetch("/api/admin/media", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      if (!res.ok) throw new Error("Failed to save settings.");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.message || "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 py-12 font-medium text-slate-500">
        <RefreshCw className="h-5 w-5 animate-spin" /> Loading settings...
      </div>
    );
  }

  const configItems = items.filter((item) => item.kind === "text");
  const mediaItems = items.filter((item) => item.kind !== "text");

  function iconFor(key: string) {
    if (key.includes("email")) return <Mail className="h-4 w-4 text-slate-500" />;
    if (key.includes("phone")) return <Phone className="h-4 w-4 text-slate-500" />;
    if (key.includes("whatsapp")) return <MessageSquare className="h-4 w-4 text-emerald-600" />;
    if (key.includes("social")) return <LinkIcon className="h-4 w-4 text-brand-primary" />;
    return <Settings className="h-4 w-4 text-slate-500" />;
  }

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800">Media and site settings</h2>
          <p className="mt-1 text-xs text-slate-500">Manage public contact details, homepage images, and shared media.</p>
        </div>
        <button
          onClick={onSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-brand-primary px-5 py-2.5 font-bold text-white shadow transition hover:opacity-90 disabled:opacity-50"
        >
          <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
        </button>
      </div>

      {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4" /> Settings saved.
        </div>
      )}

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <div>
          <h3 className="text-sm font-extrabold text-slate-800">Contact and business information</h3>
          <p className="mt-0.5 text-xs text-slate-400">These values appear in the public header, footer, and contact page.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {configItems.map((item) => (
            <div key={item.key} className="space-y-1.5 rounded-xl border border-slate-200/60 bg-slate-50/50 p-4">
              <div className="flex items-center gap-2">
                {iconFor(item.key)}
                <span className="text-xs font-bold text-slate-700">{item.label}</span>
              </div>
              <input
                type="text"
                value={item.url}
                onChange={(event) => updateUrl(item.key, event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none transition focus:border-brand-primary"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
        <div>
          <h3 className="text-sm font-extrabold text-slate-800">Public media</h3>
          <p className="mt-0.5 text-xs text-slate-400">Replace homepage, about page, and warehouse images used by the public website.</p>
        </div>
        <div className="overflow-hidden rounded-xl border border-slate-100 bg-white">
          {mediaItems.map((item) => (
            <div key={item.key} className="flex flex-col gap-6 border-b border-slate-100 p-5 last:border-0 md:flex-row md:items-center">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-800">{item.label}</span>
                  <span className="rounded border border-slate-200/50 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-600">
                    {item.key}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                    <Image className="h-3 w-3" /> {item.kind}
                  </span>
                </div>
                <p className="break-all font-mono text-xs text-slate-400">Current path: {item.url || "not set"}</p>
              </div>
              <div className="w-full shrink-0 md:w-auto">
                <MediaUploader value={item.url} onChange={(url) => updateUrl(item.key, url)} kind={item.kind as any} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
