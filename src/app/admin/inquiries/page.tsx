import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Inquiries ({inquiries.length})</h2>
        <p className="mt-1 text-sm text-slate-500">Quote requests submitted from the public website.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Message</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inquiries.map((item) => (
              <tr key={item.id} className="align-top hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-3 text-slate-500">{item.createdAt.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-800">{item.name}</div>
                  <div className="text-xs text-slate-500">{item.company || "-"}</div>
                  <a href={`mailto:${item.email}`} className="text-xs font-bold text-brand-primary">{item.email}</a>
                  <div className="text-xs text-slate-500">{item.phone || "-"}</div>
                </td>
                <td className="px-4 py-3 text-slate-700">
                  <div className="font-bold">{item.productName || "-"}</div>
                  <div className="text-xs text-slate-500">{item.skuName || ""}</div>
                </td>
                <td className="px-4 py-3 text-slate-600">{item.quantity || "-"}</td>
                <td className="max-w-md px-4 py-3 leading-6 text-slate-600">{item.message}</td>
              </tr>
            ))}
            {inquiries.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No inquiries yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
