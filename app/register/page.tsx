import { Suspense } from "react";
import { RegistrationForm } from "@/components/RegistrationForm";

export default function RegisterPage() {
  return (
    <main className="page-shell">
      <div className="section-head wide-head">
        <p className="eyebrow">Registration</p>
        <h1>Enter your district qualifier</h1>
        <p>
          Create your candidate profile, reserve a unique username, choose an activity,
          and continue to Razorpay payment.
        </p>
      </div>
      <Suspense fallback={<div className="loading-card">Loading registration...</div>}>
        <RegistrationForm />
      </Suspense>
    </main>
  );
}
