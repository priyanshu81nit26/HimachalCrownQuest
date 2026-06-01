"use client";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  runTransaction,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { auth, db, firebaseReady, functions } from "./firebase";

export type RegistrationPayload = {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  password: string;
  dob: string;
  gender: string;
  district: string;
  activity: string;
  emergency: string;
  idNumber: string;
  bio: string;
};

type StoredUser = {
  uid: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  district: string;
  password?: string;
};

type StoredRegistration = RegistrationPayload & {
  id: string;
  uid: string;
  fee: number;
  paymentStatus: string;
  createdAt: string;
};

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

const keys = {
  users: "hcq_next_users",
  registrations: "hcq_next_registrations",
  currentUser: "hcq_next_current_user",
};

export function normalizeUsername(value: string) {
  return value.trim().toLowerCase();
}

export function isValidUsername(username: string) {
  return /^[a-z0-9_]{4,20}$/.test(username);
}

export async function isUsernameAvailable(username: string) {
  const safe = normalizeUsername(username);
  if (!isValidUsername(safe)) return false;

  if (firebaseReady && db) {
    const snap = await getDoc(doc(db, "usernames", safe));
    return !snap.exists();
  }

  const users = read<StoredUser[]>(keys.users, []);
  const registrations = read<StoredRegistration[]>(keys.registrations, []);
  return (
    !users.some((user) => user.username === safe) &&
    !registrations.some((registration) => registration.username === safe)
  );
}

export async function signUpCandidate(data: {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  district: string;
  password: string;
}) {
  const username = normalizeUsername(data.username);
  if (!isValidUsername(username)) throw new Error("Use 4-20 letters, numbers, or underscores.");

  if (firebaseReady && auth && db) {
    const firebaseAuth = auth;
    const firestore = db;
    const credential = await createUserWithEmailAndPassword(firebaseAuth, data.email, data.password);
    await updateProfile(credential.user, { displayName: data.fullName });

    await runTransaction(firestore, async (transaction) => {
      const usernameRef = doc(firestore, "usernames", username);
      const usernameSnap = await transaction.get(usernameRef);
      if (usernameSnap.exists()) throw new Error("Username is already taken.");

      transaction.set(usernameRef, {
        uid: credential.user.uid,
        username,
        createdAt: new Date().toISOString(),
      });
      transaction.set(doc(firestore, "users", credential.user.uid), {
        uid: credential.user.uid,
        fullName: data.fullName,
        username,
        email: data.email.toLowerCase(),
        phone: data.phone,
        district: data.district,
        createdAt: new Date().toISOString(),
      });
    });

    return credential.user.uid;
  }

  if (!(await isUsernameAvailable(username))) throw new Error("Username is already taken.");
  const user: StoredUser = {
    uid: `demo_${Date.now().toString(36)}`,
    ...data,
    username,
    email: data.email.toLowerCase(),
  };
  const users = read<StoredUser[]>(keys.users, []);
  users.push(user);
  write(keys.users, users);
  write(keys.currentUser, user);
  return user.uid;
}

export async function signInCandidate(login: string, password: string) {
  if (firebaseReady && auth) {
    const email = login.includes("@") ? login : `${login}@username.local`;
    return signInWithEmailAndPassword(auth, email, password);
  }

  const users = read<StoredUser[]>(keys.users, []);
  const match = users.find(
    (user) =>
      (user.username === normalizeUsername(login) || user.email === login.trim().toLowerCase()) &&
      user.password === password,
  );
  if (!match) throw new Error("No matching candidate account found.");
  write(keys.currentUser, match);
  return match;
}

export async function createRegistration(payload: RegistrationPayload) {
  const username = normalizeUsername(payload.username);
  if (!isValidUsername(username)) throw new Error("Use a valid unique username.");

  const fee = 999;
  const createdAt = new Date().toISOString();

  if (firebaseReady && auth && db) {
    const firebaseAuth = auth;
    const firestore = db;
    let uid = firebaseAuth.currentUser?.uid;

    if (!uid) {
      const credential = await createUserWithEmailAndPassword(firebaseAuth, payload.email, payload.password);
      uid = credential.user.uid;
      await updateProfile(credential.user, { displayName: payload.fullName });
    }

    const registrationRef = doc(collection(firestore, "registrations"));
    await runTransaction(firestore, async (transaction) => {
      const usernameRef = doc(firestore, "usernames", username);
      const usernameSnap = await transaction.get(usernameRef);
      const ownedByCurrentUser = usernameSnap.exists() && usernameSnap.data().uid === uid;

      if (usernameSnap.exists() && !ownedByCurrentUser) {
        throw new Error("Username is already taken.");
      }

      transaction.set(usernameRef, {
        uid,
        username,
        createdAt,
      });
      transaction.set(doc(firestore, "users", uid), {
        uid,
        fullName: payload.fullName,
        username,
        email: payload.email.toLowerCase(),
        phone: payload.phone,
        district: payload.district,
        updatedAt: createdAt,
      });
      transaction.set(registrationRef, {
        ...payload,
        username,
        uid,
        fee,
        paymentStatus: "pending",
        createdAt,
      });
    });

    return { id: registrationRef.id, fee, mode: "firebase" as const };
  }

  if (!(await isUsernameAvailable(username))) throw new Error("Username is already taken.");

  const user: StoredUser = {
    uid: `demo_${Date.now().toString(36)}`,
    fullName: payload.fullName,
    username,
    email: payload.email.toLowerCase(),
    phone: payload.phone,
    district: payload.district,
    password: payload.password,
  };
  const registration: StoredRegistration = {
    ...payload,
    username,
    id: `HCQ-${Date.now().toString(36).toUpperCase()}`,
    uid: user.uid,
    fee,
    paymentStatus: "demo_pending",
    createdAt,
  };
  write(keys.users, [...read<StoredUser[]>(keys.users, []), user]);
  write(keys.currentUser, user);
  write(keys.registrations, [...read<StoredRegistration[]>(keys.registrations, []), registration]);

  return { id: registration.id, fee, mode: "demo" as const };
}

export async function startPayment(registrationId: string, fee: number, prefill: { name: string; email: string; phone: string }) {
  if (!firebaseReady || !functions) {
    return "Demo mode: registration saved. Add Firebase and Razorpay keys to activate live checkout.";
  }

  await loadRazorpay();
  if (!window.Razorpay) throw new Error("Razorpay checkout could not be loaded.");

  const createOrder = httpsCallable(functions, "createRazorpayOrder");
  const verifyPayment = httpsCallable(functions, "verifyRazorpayPayment");
  const order = (await createOrder({ registrationId })).data as {
    keyId: string;
    orderId: string;
    amount: number;
    currency: string;
  };

  return new Promise<string>((resolve, reject) => {
    const RazorpayCheckout = window.Razorpay;
    if (!RazorpayCheckout) throw new Error("Razorpay checkout could not be loaded.");

    const checkout = new RazorpayCheckout({
      key: order.keyId,
      amount: order.amount || fee * 100,
      currency: order.currency || "INR",
      name: "Himachal Crown Quest",
      description: "District qualifier registration",
      order_id: order.orderId,
      prefill,
      theme: { color: "#0d2a22" },
      async handler(response: Record<string, string>) {
        try {
          await verifyPayment({ registrationId, ...response });
          if (db) {
            await updateDoc(doc(db, "registrations", registrationId), {
              paymentStatus: "paid",
              updatedAt: new Date().toISOString(),
            });
          }
          resolve("Payment confirmed. Your district qualifier entry is locked.");
        } catch (error) {
          reject(error);
        }
      },
      modal: {
        ondismiss() {
          resolve("Payment window closed. Your registration remains pending.");
        },
      },
    });

    checkout.open();
  });
}

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Unable to load Razorpay."));
    document.body.appendChild(script);
  });
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    return JSON.parse(window.localStorage.getItem(key) || JSON.stringify(fallback)) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}
