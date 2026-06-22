import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createPayPalOrder, isPayPalConfigured } from "@/lib/paypal";
import { formatAmount, makeOrderNumber, parsePrice } from "@/lib/money";

export const dynamic = "force-dynamic";

function originFromRequest(req: NextRequest) {
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = forwardedHost || req.headers.get("host") || "localhost:6661";
  const protocol = req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
  return `${protocol}://${host}`;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const productId = Number(body.productId);
  const skuId = body.skuId ? Number(body.skuId) : null;
  const quantity = Math.max(1, Number(body.quantity || 1));
  const customerName = String(body.customerName || "").trim();
  const customerEmail = String(body.customerEmail || "").trim();

  if (!productId || !customerName || !customerEmail) {
    return NextResponse.json({ error: "Product, name, and email are required." }, { status: 400 });
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { skus: true },
  });

  if (!product) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  const sku = skuId ? product.skus.find((item) => item.id === skuId) : product.skus[0];
  const unitPriceValue = parsePrice(sku?.price);

  if (unitPriceValue <= 0) {
    return NextResponse.json(
      { error: "This product needs a valid SKU price before online checkout can be used." },
      { status: 400 },
    );
  }

  const currency = process.env.PAYPAL_CURRENCY || "USD";
  const orderNumber = makeOrderNumber();
  const unitPrice = formatAmount(unitPriceValue);
  const totalAmount = formatAmount(unitPriceValue * quantity);

  const order = await prisma.order.create({
    data: {
      orderNumber,
      productId: product.id,
      skuId: sku?.id,
      productName: product.name,
      skuName: sku?.name || "",
      customerName,
      customerEmail,
      customerPhone: String(body.customerPhone || ""),
      country: String(body.country || ""),
      address: String(body.address || ""),
      quantity,
      unitPrice,
      currency,
      totalAmount,
      notes: String(body.notes || ""),
      status: isPayPalConfigured() ? "pending_payment" : "paypal_not_configured",
    },
  });

  if (!isPayPalConfigured()) {
    return NextResponse.json({
      ok: true,
      orderNumber: order.orderNumber,
      paypalConfigured: false,
      message: "Order saved. Add PayPal credentials to enable online payment redirects.",
    });
  }

  const origin = originFromRequest(req);
  const paypal = await createPayPalOrder({
    orderNumber: order.orderNumber,
    productName: order.productName,
    skuName: order.skuName,
    quantity: order.quantity,
    unitPrice: order.unitPrice,
    totalAmount: order.totalAmount,
    currency: order.currency,
    returnUrl: `${origin}/checkout/success?orderNumber=${encodeURIComponent(order.orderNumber)}`,
    cancelUrl: `${origin}/checkout/cancel?orderNumber=${encodeURIComponent(order.orderNumber)}`,
  });

  await prisma.order.update({
    where: { id: order.id },
    data: {
      paypalOrderId: paypal.paypalOrderId,
      status: paypal.status === "CREATED" ? "paypal_created" : paypal.status.toLowerCase(),
    },
  });

  return NextResponse.json({
    ok: true,
    orderNumber: order.orderNumber,
    paypalConfigured: true,
    paypalOrderId: paypal.paypalOrderId,
    approvalUrl: paypal.approvalUrl,
  });
}
