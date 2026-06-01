"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRazorpayPayment = exports.createRazorpayOrder = void 0;
const crypto = __importStar(require("node:crypto"));
const razorpay_1 = __importDefault(require("razorpay"));
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-admin/firestore");
const https_1 = require("firebase-functions/v2/https");
(0, app_1.initializeApp)();
const db = (0, firestore_1.getFirestore)();
function razorpayClient() {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;
    if (!key_id || !key_secret) {
        throw new https_1.HttpsError("failed-precondition", "Razorpay credentials are not configured.");
    }
    return new razorpay_1.default({ key_id, key_secret });
}
exports.createRazorpayOrder = (0, https_1.onCall)({ region: "asia-south1" }, async (request) => {
    if (!request.auth) {
        throw new https_1.HttpsError("unauthenticated", "Sign in before creating a payment order.");
    }
    const registrationId = String(request.data?.registrationId || "");
    if (!registrationId) {
        throw new https_1.HttpsError("invalid-argument", "registrationId is required.");
    }
    const registrationRef = db.collection("registrations").doc(registrationId);
    const registrationSnap = await registrationRef.get();
    if (!registrationSnap.exists || registrationSnap.data()?.uid !== request.auth.uid) {
        throw new https_1.HttpsError("permission-denied", "Registration not found for this user.");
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
exports.verifyRazorpayPayment = (0, https_1.onCall)({ region: "asia-south1" }, async (request) => {
    if (!request.auth) {
        throw new https_1.HttpsError("unauthenticated", "Sign in before verifying payment.");
    }
    const registrationId = String(request.data?.registrationId || "");
    const orderId = String(request.data?.razorpay_order_id || "");
    const paymentId = String(request.data?.razorpay_payment_id || "");
    const signature = String(request.data?.razorpay_signature || "");
    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!registrationId || !orderId || !paymentId || !signature || !secret) {
        throw new https_1.HttpsError("invalid-argument", "Payment verification payload is incomplete.");
    }
    const expected = crypto
        .createHmac("sha256", secret)
        .update(`${orderId}|${paymentId}`)
        .digest("hex");
    if (expected !== signature) {
        throw new https_1.HttpsError("permission-denied", "Invalid Razorpay signature.");
    }
    const registrationRef = db.collection("registrations").doc(registrationId);
    const snap = await registrationRef.get();
    if (!snap.exists || snap.data()?.uid !== request.auth.uid) {
        throw new https_1.HttpsError("permission-denied", "Registration not found for this user.");
    }
    await registrationRef.update({
        paymentId,
        paymentOrderId: orderId,
        paymentStatus: "paid",
        updatedAt: new Date().toISOString(),
    });
    return { ok: true };
});
//# sourceMappingURL=index.js.map