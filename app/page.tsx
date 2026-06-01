import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Trophy } from "lucide-react";
import { ActivityShowcase } from "@/components/ActivityShowcase";
import { DistrictGrid } from "@/components/DistrictGrid";
import { HeroScene } from "@/components/HeroScene";
import { QualificationTimeline } from "@/components/QualificationTimeline";
import { ScrollVideoFeature } from "@/components/ScrollVideoFeature";
import { districts, finalePrizes } from "@/lib/data";

export default function HomePage() {
  return (
    <main>
      <section className="home-hero">
        <Image
          className="hero-image"
          src="/media/hero-himachal.png"
          alt="Himachal mountain championship atmosphere"
          fill
          priority
          sizes="100vw"
        />
        <HeroScene />
        <div className="hero-vignette" />

        <div className="hero-copy">
          <p className="eyebrow">12 districts. 3 disciplines. 120 finalists.</p>
          <h1>Himachal Crown Quest</h1>
          <p>
            A premium statewide championship where each district proves its best in
            endurance, stage presence, and intellect.
          </p>
          <div className="button-row">
            <Link className="primary-button" href="/register">
              Register <ArrowRight size={16} />
            </Link>
            <Link className="quiet-button" href="/districts">
              View districts
            </Link>
          </div>
        </div>

        <div className="hero-media-stack" aria-hidden="true">
          <div>
            <Image src="/media/himachal-mountain.jpg" alt="" fill sizes="280px" />
          </div>
          <div>
            <Image src="/media/himachal-debate.jpg" alt="" fill sizes="280px" />
          </div>
          <div>
            <Image src="/media/himachal-people.jpg" alt="" fill sizes="280px" />
          </div>
        </div>
      </section>

      <section className="section-shell mission-section">
        <strong>The Name Reflects the Mission</strong>
        <div>
          <h2>
            Himachal Crown Quest exists to prove talent across endurance, stage
            presence, and intellect in every district.
          </h2>
          <div className="button-row">
            <Link className="primary-button" href="/about">
              <ArrowRight size={16} />
            </Link>
            <Link className="quiet-button" href="/about">
              Discover the story
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell intro-strip">
        <strong>District to Finale</strong>
        <p>
          Every district crowns a champion. The top 10 from each qualifier move
          into a 120-candidate finale built for Himachal-wide attention.
        </p>
      </section>

      <ScrollVideoFeature />

      <section className="section-shell">
        <QualificationTimeline />
      </section>

      <section className="section-shell">
        <div className="section-head">
          <p className="eyebrow">Districts</p>
          <h2>Choose your district</h2>
          <p>Only the district image and name appear here. Open a district to see venue, prizes, activities, and registration.</p>
        </div>
        <DistrictGrid />
      </section>

      <section className="section-shell">
        <div className="section-head">
          <p className="eyebrow">Activities</p>
          <h2>Three domains, one crown</h2>
          <p>Photography-led cards keep the experience premium and focused.</p>
        </div>
        <ActivityShowcase />
      </section>

      <section className="section-shell finale-panel">
        <div>
          <p className="eyebrow">Finale</p>
          <h2>{districts.length * 10} candidates compete for Himachal.</h2>
          <p>
            District leaders enter a finale designed around public attention,
            sponsor visibility, and credible judging.
          </p>
        </div>
        <div className="prize-deck">
          {finalePrizes.map(([rank, prize]) => (
            <article key={rank}>
              <Trophy size={18} />
              <span>{rank}</span>
              <strong>{prize}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell venue-strip">
        <MapPin size={20} />
        <span>Venue pages include embedded maps, prize cards, and district-specific registration.</span>
      </section>
    </main>
  );
}
