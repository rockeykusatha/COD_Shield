import { NextResponse } from "next/server";
import { ORDERS } from "@/app/(dashboard)/orders/data";

type ActionBody = {
  action?: "CONFIRM" | "CANCEL" | "UPDATE_ADDRESS";
  address?: string;
  city?: string;
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const order = ORDERS.find((item) => item.id === token);

  if (!order) {
    return NextResponse.json({ error: "order not found" }, { status: 404 });
  }
  if (order.verificationStatus === "EXPIRED") {
    return NextResponse.json({ error: "Link expired" }, { status: 410 });
  }

  let status: "VALID" | "CONFIRMED" | "CANCELLED" = "VALID";
  if (order.verification === "confirmed" || order.verificationStatus === "CONFIRMED") {
    status = "CONFIRMED";
  } else if (order.verification === "cancelled" || order.verificationStatus === "CANCELLED") {
    status = "CANCELLED";
  }

  return NextResponse.json({
    storeName: order.storeName ?? "COD Shield Store",
    orderNumber: order.id,
    customerName: order.buyer,
    address: order.address,
    city: order.city,
    items: order.items.map((item, index) => ({
      id: `${order.id}-${index}`,
      name: item.name,
      quantity: item.qty,
      price: item.price,
    })),
    total: order.amount,
    currency: order.currency || "NPR",
    paymentMethod: "Cash on Delivery",
    status,
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;
  const body = (await request.json()) as ActionBody;
  const order = ORDERS.find((item) => item.id === token);

  if (!order) {
    return NextResponse.json({ error: "order not found" }, { status: 404 });
  }

  if (body.action === "CONFIRM") {
    order.verification = "confirmed";
    order.verificationStatus = "CONFIRMED";
  } else if (body.action === "CANCEL") {
    order.verification = "cancelled";
    order.verificationStatus = "CANCELLED";
  } else if (body.action === "UPDATE_ADDRESS" && body.address && body.city) {
    order.address = body.address;
    order.city = body.city;
  } else {
    return NextResponse.json({ error: "invalid action" }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
