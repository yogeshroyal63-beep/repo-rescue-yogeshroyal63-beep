const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || "";

function createPayment(amount) {
  return { amount, key: RAZORPAY_KEY_SECRET.slice(0, 8) + "...", status: "created" };
}
module.exports = { createPayment };
