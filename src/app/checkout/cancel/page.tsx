import Link from "next/link";
import { XCircle } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import { prisma } from "@/lib/prisma";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";

export const dynamic = "force-dynamic";

export default async function CheckoutCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ orderNumber?: string }>;
}) {
  const sp = await searchParams;
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "info@example.com");
  const phone = pickMedia(media, "company_phone", "+86 000 0000 0000");

  if (sp.orderNumber) {
    await prisma.order.updateMany({
      where: { orderNumber: sp.orderNumber },
      data: { status: "cancelled" },
    });
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <XCircle className="mx-auto h-16 w-16 text-amber-600" />
        <h1 className="mt-5 text-3xl font-black text-slate-950">Checkout cancelled</h1>
        <p className="mt-3 text-slate-600">No payment was completed. You can return to the product or send an inquiry.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/products" className="rounded bg-emerald-700 px-5 py-3 text-sm font-black text-white hover:bg-emerald-800">
            Back to products
          </Link>
          <Link href="/contact" className="rounded border border-slate-300 px-5 py-3 text-sm font-black text-slate-700 hover:border-emerald-700">
            Send inquiry
          </Link>
        </div>
      </section>
      <PublicFooter
        email={email}
        phone={phone}
        whatsapp={pickMedia(media, "company_whatsapp", phone)}
        address={pickMedia(media, "company_address", "Fuzhou, Fujian, China / Dar es Salaam, Tanzania")}
      />
    </main>
  );
}
