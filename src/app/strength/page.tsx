import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, Clock3, Globe2, Users2 } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";
import { companyStats, timelineItems } from "@/lib/site-content";

export const dynamic = "force-dynamic";

const showcaseItems = [
  {
    src: "/site-assets/history/leadership-meeting-hall.jpg",
    title: "Leadership and partner meeting",
    text: "Management and partners discuss product direction and market development in a formal company setting.",
  },
  {
    src: "/site-assets/history/partner-visit-tanzania.jpg",
    title: "Overseas partner visit",
    text: "A real field visit and company reception image that speaks to overseas market presence.",
  },
  {
    src: "/site-assets/history/africa-assembly-opening.jpg",
    title: "East Africa assembly opening",
    text: "Assembly project group photo used to show overseas manufacturing and market execution.",
  },
  {
    src: "/site-assets/history/dealer-conference.jpg",
    title: "Dealer conference",
    text: "Dealer network communication and market coordination image from the company archive.",
  },
  {
    src: "/site-assets/history/product-development-meeting.jpg",
    title: "Product development discussion",
    text: "Product planning, model alignment, and market development discussion with partners.",
  },
  {
    src: "/site-assets/history/partner-factory-visit.jpg",
    title: "Factory visit and cooperation",
    text: "A formal partner photo in front of the company gate, suitable for enterprise strength display.",
  },
];

const capabilityBlocks = [
  {
    title: "Sales and service roots",
    text: "The company story starts from motorcycle sales, maintenance, and store operation, giving the business a real market base.",
    Icon: Users2,
  },
  {
    title: "Factory and product discipline",
    text: "Hundreds of factory visits, model matching, and packaging checks shape how motorcycles and parts are selected.",
    Icon: Building2,
  },
  {
    title: "Overseas experience",
    text: "East Africa assembly, dealer activity, and market cooperation photos reflect an operating footprint beyond a domestic catalog.",
    Icon: Globe2,
  },
  {
    title: "Long-term development",
    text: "The timeline records store growth, technical accumulation, and the shift into an integrated B2B + B2C website platform.",
    Icon: Clock3,
  },
];

export default async function StrengthPage() {
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "sales@walton-moto.com");
  const phone = pickMedia(media, "company_phone", "+86 0000 0000 0000");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />

      <section className="relative overflow-hidden bg-slate-950">
        <Image
          src="/site-assets/history/africa-assembly-opening.jpg"
          alt="Company strength and development journey"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 text-white sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-wide text-amber-300">Company strength and journey</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-black leading-tight sm:text-5xl">
            Real company photos, real market activity, and a development path built over time.
          </h1>
          <p className="mt-5 max-w-2xl leading-7 text-slate-200">
            This page uses leadership meetings, overseas visits, dealer conferences, and factory cooperation photos to show
            how Walton grew from sales and service into a motorcycle and parts export platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded bg-emerald-600 px-5 py-3 text-sm font-black text-white hover:bg-emerald-500">
              Start cooperation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/gallery" className="inline-flex items-center gap-2 rounded border border-white/45 px-5 py-3 text-sm font-black text-white hover:bg-white hover:text-slate-950">
              View gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {companyStats.map((item) => (
            <div key={item.label} className="bg-white p-4 shadow-sm">
              <div className="text-2xl font-black text-emerald-700">{item.value}</div>
              <div className="mt-1 text-sm font-semibold leading-5 text-slate-600">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {capabilityBlocks.map(({ title, text, Icon }) => (
            <div key={title} className="border border-slate-200 bg-white p-6 shadow-sm">
              <Icon className="mb-4 h-6 w-6 text-emerald-700" />
              <h2 className="text-lg font-black text-slate-950">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-amber-300">Development timeline</p>
              <h2 className="mt-2 text-3xl font-black">Key steps in the company story</h2>
            </div>
            <Link href="/about" className="inline-flex items-center gap-2 text-sm font-black text-amber-300 hover:text-amber-200">
              Read company profile <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-wide text-emerald-700">Real photos</p>
          <h2 className="mt-2 text-3xl font-black text-slate-950">Leadership, partners, assembly, and dealer activity</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
            These archive photos are selected to show enterprise depth, not decoration: who the company works with,
            where it operates, and how the business evolved.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((item) => (
            <div key={item.src} className="overflow-hidden bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-slate-100">
                <Image src={item.src} alt={item.title} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-black text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-emerald-800 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-amber-300">Company hard strength</p>
            <h2 className="mt-2 text-3xl font-black">Built on people, market experience, and real operating scenes.</h2>
            <p className="mt-4 max-w-xl leading-7 text-emerald-50">
              The strength page is meant to give buyers a quick, credible sense of the company behind the catalog before they
              decide whether to ask for a quote, compare products, or start cooperation.
            </p>
          </div>
          <div className="rounded-lg bg-white p-5 text-slate-900 shadow-xl">
            <div className="grid gap-3 text-sm font-semibold text-slate-700">
              {[
                "Motorcycle sales and service roots since 1993",
                "20+ stores and 4S repair experience",
                "Hundreds of factory visits and model checks",
                "East Africa assembly and dealer network material",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <BadgeCheck className="h-5 w-5 text-emerald-700" /> {item}
                </div>
              ))}
            </div>
          </div>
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
