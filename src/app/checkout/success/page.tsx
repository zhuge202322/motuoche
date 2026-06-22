import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import PublicHeader from "@/components/site/PublicHeader";
import PublicFooter from "@/components/site/PublicFooter";
import { prisma } from "@/lib/prisma";
import { capturePayPalOrder, isPayPalConfigured } from "@/lib/paypal";
import { getAllSiteMedia, pickMedia } from "@/lib/site-media";

export const dynamic = "force-dynamic";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderNumber?: string; token?: string }>;
}) {
  const sp = await searchParams;
  const media = await getAllSiteMedia();
  const email = pickMedia(media, "company_email", "info@example.com");
  const phone = pickMedia(media, "company_phone", "+86 000 0000 0000");
  let status = "Payment return received.";
  let order = null;

  if (sp.orderNumber) {
    order = await prisma.order.findUnique({ where: { orderNumber: sp.orderNumber } });
  }

  if (order && sp.token && isPayPalConfigured()) {
    try {
      const capture = await capturePayPalOrder(sp.token);
      const captureId = capture?.purchase_units?.[0]?.payments?.captures?.[0]?.id || "";
      await prisma.order.update({
        where: { id: order.id },
        data: {
          status: "paid",
          paypalOrderId: sp.token,
          paypalCaptureId: captureId,
        },
      });
      status = "Payment completed successfully.";
    } catch (error) {
      await prisma.order.update({
        where: { id: order.id },
        data: { status: "capture_failed" },
      });
      status = "Payment was approved, but capture needs manual review.";
    }
  }

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <PublicHeader email={email} phone={phone} />
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-700" />
        <h1 className="mt-5 text-3xl font-black text-slate-950">{status}</h1>
        <p className="mt-3 text-slate-600">
          {order ? `Order number: ${order.orderNumber}` : "Your order return was received."}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/products" className="rounded bg-emerald-700 px-5 py-3 text-sm font-black text-white hover:bg-emerald-800">
            Continue shopping
          </Link>
          <Link href="/contact" className="rounded border border-slate-300 px-5 py-3 text-sm font-black text-slate-700 hover:border-emerald-700">
            Contact us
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
