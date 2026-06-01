import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin, Trophy } from "lucide-react";
import { LeaderboardClient } from "@/components/LeaderboardClient";
import { activities, districtBySlug, districts, mapEmbedUrl, prizeLadder } from "@/lib/data";

export function generateStaticParams() {
  return districts.map((district) => ({ slug: district.slug }));
}

export default async function DistrictPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const district = districtBySlug(slug);
  if (!district) notFound();

  return (
    <main>
      <section className="district-hero">
        <Image
          src={district.image}
          alt={`${district.name} qualifier venue mood`}
          fill
          priority
          sizes="100vw"
          style={{ objectPosition: district.imagePosition }}
        />
        <div className="district-hero-overlay" />
        <div className="district-hero-copy">
          <p className="eyebrow">District qualifier</p>
          <h1>{district.championTitle}</h1>
          <p>{district.description}</p>
          <div className="button-row">
            <Link className="primary-button" href={`/register?district=${district.slug}`}>
              Register <ArrowRight size={16} />
            </Link>
            <Link className="quiet-button" href="#venue">
              Venue
            </Link>
          </div>
        </div>
      </section>

      <section className="section-shell district-info-grid">
        <article className="tilt-card">
          <MapPin size={20} />
          <span>Venue</span>
          <strong>{district.venue}</strong>
        </article>
        <article className="tilt-card">
          <CalendarDays size={20} />
          <span>Date</span>
          <strong>{district.date}</strong>
        </article>
        <article className="tilt-card">
          <Trophy size={20} />
          <span>Champion prize</span>
          <strong>{district.championPrize}</strong>
        </article>
      </section>

      <section className="section-shell split-section" id="venue">
        <div>
          <p className="eyebrow">Venue and prize structure</p>
          <h2>Designed like a district final, not a casual audition.</h2>
          <p>
            Every qualifier gets a dedicated venue plan, prize ladder, public rankings,
            and a top-10 route into the finale.
          </p>
          <div className="prize-stack">
            {prizeLadder.map(([rank, prize]) => (
              <div key={rank}>
                <span>{rank}</span>
                <strong>{prize}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="map-card">
          <iframe title={`${district.name} venue map`} src={mapEmbedUrl(district.lat, district.lon)} loading="lazy" />
        </div>
      </section>

      <section className="section-shell">
        <div className="section-head">
          <p className="eyebrow">District activities</p>
          <h2>Register for one domain</h2>
        </div>
        <div className="district-activity-deck">
          {activities.map((activity, index) => (
            <article className="photo-tilt" key={activity.id} style={{ "--tilt": `${(index - 1) * 4}deg` } as React.CSSProperties}>
              <Image src={activity.image} alt={`${activity.name} in ${district.name}`} fill sizes="(max-width: 900px) 100vw, 33vw" />
              <div>
                <h3>{activity.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell">
        <LeaderboardClient initialDistrict={district.slug} />
      </section>
    </main>
  );
}
