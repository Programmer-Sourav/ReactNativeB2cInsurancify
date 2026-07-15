const razorpayAdapter = {
  name: "razorpay",
  async createOrder({ amountInPaise, currency }) {
    return { orderId: "order_mock", amount: amountInPaise, currency };
  },
  async verifyPayment({ orderId, paymentId, signature }) {
    return Boolean(orderId && paymentId && signature);
  }
};

const stripeAdapter = {
  name: "stripe",
  async createOrder({ amountInPaise, currency }) {
    return { orderId: "pi_mock", amount: amountInPaise, currency };
  },
  async verifyPayment({ orderId, paymentId }) {
    return Boolean(orderId && paymentId);
  }
};

const GATEWAYS = { razorpay: razorpayAdapter, stripe: stripeAdapter };

export function resolveGateway(name) {
  const adapter = GATEWAYS[name];
  if (!adapter) throw new Error(`Unknown payment gateway: ${name}`);
  return adapter;
}
