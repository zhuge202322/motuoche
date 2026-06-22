"use client";

import Link from "next/link";
import { Mail, Menu, Phone, Search, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/motorcycles", label: "Motorcycles" },
  { href: "/parts", label: "Parts" },
  { href: "/products", label: "All Products" },
  { href: "/factory", label: "Factory" },
  { href: "/strength", label: "Strength" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function PublicHeader({
  email = "sales@walton-moto.com",
  phone = "+86 0000 0000 0000",
}: {
  email?: string;
  phone?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs text-slate-600 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <a className="inline-flex min-w-0 items-center gap-1.5 hover:text-slate-950" href={`mailto:${email}`}>
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{email}</span>
          </a>
          <a className="hidden items-center gap-1.5 hover:text-slate-950 sm:inline-flex" href={`tel:${phone}`}>
            <Phone className="h-3.5 w-3.5" />
            {phone}
          </a>
        </div>
        <div className="hidden items-center gap-4 font-semibold md:flex">
          <Link href="/products?search=CG125" className="inline-flex items-center gap-1.5 hover:text-slate-950">
            <Search className="h-3.5 w-3.5" />
            CG125
          </Link>
          <Link href="/admin" className="text-slate-500 hover:text-slate-950">
            Admin
          </Link>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-emerald-700 text-sm font-black text-white">
            H
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-black uppercase tracking-wide text-slate-950">HONLG Walton</span>
            <span className="block truncate text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Motorcycles & Parts
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-bold text-slate-700 hover:text-emerald-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded border border-slate-200 px-3 py-2 text-sm font-black text-slate-700 hover:border-emerald-700 hover:text-emerald-700"
          >
            <Search className="h-4 w-4" />
            Catalog
          </Link>
          <Link
            href="/contact"
            className="rounded bg-amber-500 px-4 py-2 text-sm font-black text-slate-950 hover:bg-amber-400"
          >
            Get Quote
          </Link>
        </div>
        <button
          className="rounded border border-slate-200 p-2 text-slate-700 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/admin" onClick={() => setOpen(false)} className="rounded px-3 py-2 text-sm font-bold text-slate-500 hover:bg-slate-50">
              Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
