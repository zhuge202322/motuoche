import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
  }

  const inquiry = await prisma.inquiry.create({
    data: {
      type: String(body.type || "quote"),
      productId: body.productId ? Number(body.productId) : null,
      productName: String(body.productName || ""),
      skuName: String(body.skuName || ""),
      name,
      company: String(body.company || ""),
      email,
      phone: String(body.phone || ""),
      country: String(body.country || ""),
      quantity: String(body.quantity || ""),
      preferredContact: String(body.preferredContact || "email"),
      message,
    },
  });

  return NextResponse.json({ ok: true, id: inquiry.id });
}
