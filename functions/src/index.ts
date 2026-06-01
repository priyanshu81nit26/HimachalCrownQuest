import * as crypto from "node:crypto";
import Razorpay from "razorpay";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { HttpsError, onCall } from "firebase-functions/v2/https";

initializeApp();

const db = getFirestore();

function razorpayClient() {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    throw new HttpsError("failed-precondition", "Razorpay credentials are not configured.");
  }

  return new Razorpay({ key_id, key_secret });
}

export const createRazorpayOrder = onCall({ region: "asia-south1" }, async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in before creating a payment order.");
  }

  const registrationId = String(request.data?.registrationId || "");
  if (!registrationId) {
    throw new HttpsError("invalid-argument", "registrationId is required.");
  }

  const registrationRef = db.collection("registrations").doc(registrationId);
  const registrationSnap = await registrationRef.get();

  if (!registrationSnap.exists || registrationSnap.data()?.uid !== request.auth.uid) {
    throw new HttpsError("permission-denied", "Registration not found for this user.");
  }

  const amount = Number(registrationSnap.data()?.fee || 999) * 100;
  const order = await razorpayClient().orders.create({
    amount,
    currency: "INR",
    receipt: registrationId.slice(0, 40),
    notes: {
      registrationId,
      uid: request.auth.uid,
    },
  });

  await registrationRef.update({
    paymentOrderId: order.id,
    paymentStatus: "order_created",
    updatedAt: new Date().toISOString(),
  });

  return {
    keyId: process.env.RAZORPAY_KEY_ID,
    orderId: order.id,
    amount,
    currency: "INR",
  };
});

export const verifyRazorpayPayment = onCall({ region: "asia-south1" }, async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Sign in before verifying payment.");
  }

  const registrationId = String(request.data?.registrationId || "");
  const orderId = String(request.data?.razorpay_order_id || "");
  const paymentId = String(request.data?.razorpay_payment_id || "");
  const signature = String(request.data?.razorpay_signature || "");
  const secret = process.env.RAZORPAY_KEY_SECRET;

  if (!registrationId || !orderId || !paymentId || !signature || !secret) {
    throw new HttpsError("invalid-argument", "Payment verification payload is incomplete.");
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  if (expected !== signature) {
    throw new HttpsError("permission-denied", "Invalid Razorpay signature.");
  }

  const registrationRef = db.collection("registrations").doc(registrationId);
  const snap = await registrationRef.get();

  if (!snap.exists || snap.data()?.uid !== request.auth.uid) {
    throw new HttpsError("permission-denied", "Registration not found for this user.");
  }

  await registrationRef.update({
    paymentId,
    paymentOrderId: orderId,
    paymentStatus: "paid",
    updatedAt: new Date().toISOString(),
  });

  return { ok: true };
});
