import Image from "next/image";
import Link from "next/link";
import { districts } from "@/lib/data";

export function DistrictGrid() {
  return (
    <div className="district-grid">
      {districts.map((district) => (
        <Link className="district-tile" key={district.slug} href={`/districts/${district.slug}`}>
          <Image
            src={district.image}
            alt={`${district.name} district qualifier`}
            fill
            sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 25vw"
            style={{ objectPosition: district.imagePosition }}
          />
          <span>{district.name}</span>
        </Link>
      ))}
    </div>
  );
}
