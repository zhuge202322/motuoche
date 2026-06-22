import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Globe2, Store, Wrench } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { companyStats, timelineItems } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");
  const aboutImage = pickMedia(media, "about_image", "/site-assets/company/assembly-line.jpg");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-emerald-700">About Walton</p>
          <h1 className="mt-2 text-4xl font-black leading-tight text-slate-950">
            Motorcycle export experience shaped by sales, repair, factory sourcing, and overseas markets.
          </h1>
          <p className="mt-5 leading-7 text-slate-600">
            Fuzhou Walton Import & Export Co., Ltd. is focused on motorcycle parts processing and export. Its management
            background reaches back to 1993, covering motorcycle sales, maintenance services, brand operation, store network
            development, repair service, factory visits, quality inspection, and overseas supply cooperation.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            Walton mainly serves CG125, GN125, TVS125, BAJAJ150 and related motorcycle markets, while also supporting HONLG
            complete motorcycles, CKD/OEM cooperation, market-fit accessories, East Africa warehouse supply, and after-sales parts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/factory" className="inline-flex items-center gap-2 rounded bg-emerald-700 px-5 py-3 text-sm font-black text-white hover:bg-emerald-800">
              Factory & supply <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="rounded border border-slate-300 px-5 py-3 text-sm font-black text-slate-700 hover:border-emerald-700 hover:text-emerald-700">
              Contact Walton
            </Link>
          </div>
        </div>
        <div className="relative min-h-[520px] overflow-hidden rounded-lg bg-slate-100">
          <Image src={aboutImage} alt="Motorcycle assembly line" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {companyStats.map((item) => (
            <div key={item.label} className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="text-2xl font-black text-emerald-700">{item.value}</div>
              <p className="mt-3 text-sm font-semibold leading-6 text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Company advantages</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950">A practical team for motorcycle supply</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Sales network roots", "More than 20 motorcycle sales stores and 4S repair service experience.", Store],
            ["Technical inspection", "Attention to material, processing, heat treatment, packaging, part code, and loading quantity.", BadgeCheck],
            ["Factory knowledge", "Technicians have visited hundreds of motorcycle parts manufacturers across China.", Building2],
            ["Global market service", "Products and support are oriented to Africa, Middle East, Southeast Asia, Americas, and distributor needs.", Globe2],
          ].map(([title, text, Icon]: any) => (
            <div key={title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="mb-4 h-6 w-6 text-emerald-700" />
              <h3 className="font-black text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Development timeline</p>
            <h2 className="mt-2 text-3xl font-black">From repair service to integrated export platform</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {timelineItems.map((item) => (
              <div key={item.year} className="border border-white/10 bg-white/5 p-5">
                <div className="text-2xl font-black text-amber-300">{item.year}</div>
                <h3 className="mt-4 font-black">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_440px] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Product focus</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950">Motorcycles, engines, accessories, and after-sales parts</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Walton company product direction includes CG125/150cc, GN125/150cc, TVS125cc, BAJAJ150cc engines and vehicle body parts,
            CKD motorcycle cooperation, and popular modified accessories developed around market demand.
          </p>
          <div className="mt-6 grid gap-2">
            {["HONLG complete motorcycle models", "CG/GN/TVS/BAJAJ related spare parts", "Engine and body parts", "Overseas warehouse and after-sales supply"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Wrench className="h-5 w-5 text-emerald-700" /> {item}
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-80 overflow-hidden rounded-lg bg-slate-100">
          <Image src="/site-assets/company/partner-meeting.jpg" alt="Walton partner development" fill sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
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
