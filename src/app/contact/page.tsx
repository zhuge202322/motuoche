import Image from "next/image";
import Link from "next/link";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import InquiryForm from "@/components/site/InquiryForm";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { Mail, MapPin, MessageSquare, Phone, Send, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const whatsapp = pickMedia(media, "company_whatsapp", phone);
  const address = pickMedia(media, "company_address", "Fuzhou, Fujian, China / East Africa service network");
  const contactImage = pickMedia(media, "warehouse_image", "/site-assets/company/warehouse.jpg");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="relative overflow-hidden bg-slate-950">
        <Image src={contactImage} alt="Walton warehouse contact" fill priority sizes="100vw" className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">Contact</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black sm:text-5xl">Send motorcycle, parts, wholesale, or PayPal order requests</h1>
          <p className="mt-4 max-w-2xl leading-7 text-slate-200">
            Share product model, part code, sample photo, target market, quantity, and preferred contact method. Walton will help
            confirm fitment, quotation, SKU order mode, and supply plan.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
        <div className="grid gap-5">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-black text-slate-950">Business contacts</h2>
            <div className="mt-5 grid gap-4 text-sm text-slate-700">
              <a href={`mailto:${email}`} className="flex gap-3 hover:text-emerald-700">
                <Mail className="h-5 w-5 text-emerald-700" /> {email}
              </a>
              <a href={`tel:${phone}`} className="flex gap-3 hover:text-emerald-700">
                <Phone className="h-5 w-5 text-emerald-700" /> {phone}
              </a>
              <div className="flex gap-3">
                <MessageSquare className="h-5 w-5 text-emerald-700" /> {whatsapp}
              </div>
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 text-emerald-700" /> {address}
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-xl font-black text-slate-950">What to send</h2>
            <div className="mt-5 grid gap-3">
              {[
                "Motorcycle model, displacement, configuration, and target market.",
                "Parts name, part code, sample photo, and compatible model.",
                "Quantity, destination country, packaging preference, and order schedule.",
                "Whether you need PayPal retail order help or B2B wholesale quote.",
              ].map((item) => (
                <div key={item} className="flex gap-3 text-sm font-semibold leading-6 text-slate-700">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-lg bg-slate-200">
            <Image src="/site-assets/company/market-team.jpg" alt="Market team" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-950">Inquiry form</h2>
              <p className="mt-1 text-sm leading-6 text-slate-600">The message will be saved in the website backend inquiry list.</p>
            </div>
            <span className="rounded bg-emerald-700 p-2 text-white"><Send className="h-5 w-5" /></span>
          </div>
          <InquiryForm />
        </div>
      </section>

      <section className="bg-slate-950 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            ["Browse", "Start from motorcycles, parts categories, or catalog search.", "/products"],
            ["Confirm", "Use inquiry to confirm fitment, packing, quantity, and quotation.", "/contact"],
            ["Order", "Priced SKUs can use the PayPal-ready order workflow after setup.", "/products"],
          ].map(([title, text, href]) => (
            <Link key={title} href={href} className="rounded-lg border border-white/10 bg-white/5 p-6 hover:bg-white/10">
              <h3 className="font-black text-amber-300">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{text}</p>
            </Link>
          ))}
        </div>
      </section>

      <PublicFooter email={email} phone={phone} whatsapp={whatsapp} address={address} />
    </main>
  );
}
