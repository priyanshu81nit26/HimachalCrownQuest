import Link from "next/link";
import { SignInForm } from "@/components/AuthForms";

export default function SignInPage() {
  return (
    <main className="auth-shell">
      <section>
        <p className="eyebrow">Candidate access</p>
        <h1>Sign in</h1>
        <p>Access registration status, payment status, district rank, and finale eligibility.</p>
        <Link className="quiet-link" href="/signup">
          New candidate? Create account
        </Link>
      </section>
      <SignInForm />
    </main>
  );
}
