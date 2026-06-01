import Link from "next/link";
import { SignUpForm } from "@/components/AuthForms";

export default function SignUpPage() {
  return (
    <main className="auth-shell">
      <section>
        <p className="eyebrow">Candidate access</p>
        <h1>Create your account</h1>
        <p>
          Your username is unique across the platform and becomes part of your district profile.
        </p>
        <Link className="quiet-link" href="/signin">
          Already registered? Sign in
        </Link>
      </section>
      <SignUpForm />
    </main>
  );
}
