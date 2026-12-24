// app/api/shipping/route.ts
import { NextRequest, NextResponse } from "next/server";

const SHIPROCKET_BASE = "https://apiv2.shiprocket.in/v1/external";
const PICKUP_PINCODE = "276403";

async function getToken() {
  const email = process.env.SHIPROCKET_EMAIL;
  const password = process.env.SHIPROCKET_PASSWORD;
  if (!email || !password) {
    throw new Error("Missing Shiprocket API credentials");
  }

  const res = await fetch(`${SHIPROCKET_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Shiprocket auth failed");
  }
  const data = await res.json();
  return data.token as string;
}

export async function GET(req: NextRequest) {
  try {
    const deliveryPostcode = req.nextUrl.searchParams.get("pincode") || "";
    const weight = req.nextUrl.searchParams.get("weight") || "0.75";
    const cod = req.nextUrl.searchParams.get("cod") === "1" ? "1" : "0";

    if (!/^\d{6}$/.test(deliveryPostcode)) {
      return NextResponse.json({ error: "Invalid 6-digit pincode" }, { status: 400 });
    }

    const token = await getToken();
    const url = new URL(`${SHIPROCKET_BASE}/courier/serviceability/`);
    url.searchParams.set("pickup_postcode", PICKUP_PINCODE);
    url.searchParams.set("delivery_postcode", deliveryPostcode);
    url.searchParams.set("weight", weight);
    url.searchParams.set("cod", cod);

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Shipping check failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = await getToken();

    const res = await fetch(`${SHIPROCKET_BASE}/orders/create/adhoc`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Order creation failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
