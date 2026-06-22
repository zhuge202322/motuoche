import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";

export default function PublicFooter({
  email = "sales@walton-moto.com",
  phone = "+86 0000 0000 0000",
  whatsapp = "+86 0000 0000 0000",
  address = "Fuzhou, Fujian, China / East Africa service network",
}: {
  email?: string;
  phone?: string;
  whatsapp?: string;
  address?: string;
}) {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.35fr_0.75fr_0.9fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded bg-emerald-600 font-black">H</span>
            <div>
              <div className="font-black uppercase tracking-wide">HONLG Walton</div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">Motorcycles, parts, sourcing, service</div>
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-300">
            Fuzhou Walton Import & Export Co., Ltd. supplies HONLG motorcycles, CG/GN/TVS/BAJAJ related parts, CKD/OEM
            cooperation, export inquiries, and retail-ready online order support.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-wide text-slate-300">Catalog</h3>
          <div className="grid gap-2 text-sm text-slate-300">
            <Link href="/motorcycles" className="hover:text-white">Motorcycles</Link>
            <Link href="/parts" className="hover:text-white">Parts Categories</Link>
            <Link href="/products" className="hover:text-white">All Products</Link>
            <Link href="/products?search=engine" className="hover:text-white">Engine Parts</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-wide text-slate-300">Company</h3>
          <div className="grid gap-2 text-sm text-slate-300">
            <Link href="/factory" className="hover:text-white">Factory & Supply</Link>
            <Link href="/strength" className="hover:text-white">Strength & Journey</Link>
            <Link href="/gallery" className="hover:text-white">Gallery & Videos</Link>
            <Link href="/about" className="hover:text-white">About Walton</Link>
            <Link href="/admin" className="hover:text-white">Admin</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-black uppercase tracking-wide text-slate-300">Contact</h3>
          <div className="grid gap-3 text-sm text-slate-300">
            <a href={`mailto:${email}`} className="flex items-start gap-2 hover:text-white">
              <Mail className="mt-0.5 h-4 w-4 text-amber-400" /> {email}
            </a>
            <a href={`tel:${phone}`} className="flex items-start gap-2 hover:text-white">
              <Phone className="mt-0.5 h-4 w-4 text-amber-400" /> {phone}
            </a>
            <div className="flex items-start gap-2">
              <MessageSquare className="mt-0.5 h-4 w-4 text-amber-400" /> {whatsapp}
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-amber-400" /> {address}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        Copyright {new Date().getFullYear()} HONLG Walton. All rights reserved.
      </div>
    </footer>
  );
}
