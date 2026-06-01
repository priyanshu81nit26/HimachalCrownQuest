import Image from "next/image";
import { activities } from "@/lib/data";

export function ActivityShowcase() {
  return (
    <div className="activity-showcase">
      {activities.map((activity) => (
        <article className="activity-card" key={activity.id}>
          <Image src={activity.image} alt={`${activity.name} event`} fill sizes="(max-width: 900px) 100vw, 33vw" />
          <div className="activity-card-content">
            <h3>{activity.name}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}
