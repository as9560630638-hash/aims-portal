import crypto from "crypto";

export type Gateway = "razorpay" | "stripe" | "sandbox";

export function detectGateway(): Gateway {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    return "razorpay";
  }
  if (process.env.STRIPE_SECRET_KEY) {
    return "stripe";
  }
  if (process.env.ALLOW_SANDBOX_PAYMENT === "true") {
    return "sandbox";
  }
  throw new Error("No payment gateway configured");
}

export async function createGatewayOrder(amountInr: number): Promise<{
  gateway: Gateway;
  gatewayOrderId: string;
  key?: string;
}> {
  const gateway = detectGateway();

  if (gateway === "sandbox") {
    return {
      gateway: "sandbox",
      gatewayOrderId: `sandbox_${crypto.randomBytes(8).toString("hex")}`,
    };
  }

  if (gateway === "razorpay") {
    const auth = Buffer.from(
      `${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`
    ).toString("base64");

    const res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountInr * 100, // paise
        currency: "INR",
        receipt: `aims_${Date.now()}`,
      }),
    });

    if (!res.ok) throw new Error("Razorpay order creation failed");
    const data = await res.json();
    return {
      gateway: "razorpay",
      gatewayOrderId: data.id,
      key: process.env.RAZORPAY_KEY_ID,
    };
  }

  throw new Error(`Gateway ${gateway} not fully implemented`);
}

export function verifyRazorpaySignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const body = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
    .update(body)
    .digest("hex");
  return expected === signature;
}
