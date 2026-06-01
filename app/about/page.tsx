import Link from "next/link";
import { QualificationTimeline } from "@/components/QualificationTimeline";
import { finalePrizes } from "@/lib/data";

export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="about-hero-panel">
        <p className="eyebrow">About us</p>
        <h1>A SaaS-grade event platform for Himachali talent.</h1>
        <p>
          Himachal Crown Quest combines district registration, staged qualification,
          leaderboards, payment, venue information, and finale management into one
          professional championship experience.
        </p>
        <div className="social-row">
          <Link href="https://www.instagram.com/" target="_blank">Instagram</Link>
          <Link href="https://www.linkedin.com/" target="_blank">LinkedIn</Link>
          <Link href="https://twitter.com/" target="_blank">Twitter</Link>
          <Link href="https://www.facebook.com/" target="_blank">Facebook</Link>
        </div>
      </div>
      <section className="process-grid">
        <article>
          <span>01</span>
          <h2>Registration engine</h2>
          <p>Unique usernames, Firebase-ready accounts, candidate profiles, and district entry forms.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Operational dashboard</h2>
          <p>District workflows, staged shortlisting, prize data, venue pages, and live leaderboards.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Payment-ready stack</h2>
          <p>Razorpay order creation, verification hooks, and Firestore security rules for production.</p>
        </article>
      </section>
      <QualificationTimeline />
      <section className="prize-stack about-prizes">
        {finalePrizes.map(([rank, prize]) => (
          <div key={rank}>
            <span>{rank}</span>
            <strong>{prize}</strong>
          </div>
        ))}
      </section>
    </main>
  );
}
