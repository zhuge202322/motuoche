import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Orders ({orders.length})</h2>
        <p className="mt-1 text-sm text-slate-500">PayPal and online checkout orders from the public website.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="align-top hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="font-mono text-xs font-bold text-slate-800">{order.orderNumber}</div>
                  <div className="mt-1 text-xs text-slate-500">{order.createdAt.toLocaleString()}</div>
                  {order.paypalOrderId && <div className="mt-1 font-mono text-[11px] text-slate-400">{order.paypalOrderId}</div>}
                </td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-800">{order.customerName}</div>
                  <a href={`mailto:${order.customerEmail}`} className="text-xs font-bold text-brand-primary">{order.customerEmail}</a>
                  <div className="text-xs text-slate-500">{order.customerPhone || "-"}</div>
                  <div className="text-xs text-slate-500">{order.country || "-"}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-800">{order.productName}</div>
                  <div className="text-xs text-slate-500">{order.skuName || "-"}</div>
                  <div className="text-xs text-slate-500">Qty: {order.quantity}</div>
                </td>
                <td className="px-4 py-3 font-bold text-slate-800">
                  {order.currency} {order.totalAmount}
                  <div className="text-xs font-normal text-slate-500">Unit: {order.unitPrice}</div>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700">{order.status}</span>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-400">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
