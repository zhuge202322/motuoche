type PayPalLink = {
  href: string;
  rel: string;
  method?: string;
};

type PayPalOrderResponse = {
  id: string;
  status: string;
  links?: PayPalLink[];
};

type CreatePayPalOrderInput = {
  orderNumber: string;
  productName: string;
  skuName?: string;
  quantity: number;
  unitPrice: string;
  totalAmount: string;
  currency: string;
  returnUrl: string;
  cancelUrl: string;
};

function baseUrl() {
  return process.env.PAYPAL_ENV === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
}

export function isPayPalConfigured() {
  return Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
}

async function getAccessToken() {
  if (!isPayPalConfigured()) {
    throw new Error("PayPal is not configured.");
  }

  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`,
  ).toString("base64");

  const res = await fetch(`${baseUrl()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PayPal token request failed: ${text}`);
  }

  const data = await res.json();
  return data.access_token as string;
}

export async function createPayPalOrder(input: CreatePayPalOrderInput) {
  const token = await getAccessToken();
  const description = [input.productName, input.skuName].filter(Boolean).join(" - ");

  const res = await fetch(`${baseUrl()}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      "PayPal-Request-Id": input.orderNumber,
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: input.orderNumber,
          custom_id: input.orderNumber,
          description,
          amount: {
            currency_code: input.currency,
            value: input.totalAmount,
            breakdown: {
              item_total: {
                currency_code: input.currency,
                value: input.totalAmount,
              },
            },
          },
          items: [
            {
              name: input.productName.slice(0, 127),
              sku: input.skuName || input.orderNumber,
              quantity: String(input.quantity),
              unit_amount: {
                currency_code: input.currency,
                value: input.unitPrice,
              },
              category: "PHYSICAL_GOODS",
            },
          ],
        },
      ],
      application_context: {
        brand_name: "Walton Motorcycle Parts",
        landing_page: "NO_PREFERENCE",
        user_action: "PAY_NOW",
        shipping_preference: "GET_FROM_FILE",
        return_url: input.returnUrl,
        cancel_url: input.cancelUrl,
      },
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PayPal order creation failed: ${text}`);
  }

  const data = (await res.json()) as PayPalOrderResponse;
  const approvalUrl = data.links?.find((link) => link.rel === "approve")?.href;

  return {
    paypalOrderId: data.id,
    status: data.status,
    approvalUrl,
  };
}

export async function capturePayPalOrder(paypalOrderId: string) {
  const token = await getAccessToken();
  const res = await fetch(`${baseUrl()}/v2/checkout/orders/${paypalOrderId}/capture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PayPal capture failed: ${text}`);
  }

  return res.json();
}
