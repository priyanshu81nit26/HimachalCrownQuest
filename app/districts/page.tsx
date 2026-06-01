import { DistrictGrid } from "@/components/DistrictGrid";

export default function DistrictsPage() {
  return (
    <main className="page-shell">
      <div className="section-head wide-head">
        <p className="eyebrow">Districts</p>
        <h1>Pick your qualifier district</h1>
        <p>
          The grid stays intentionally clean: image and district name only. Click any district
          to open its venue, prizes, activity schedule, map, and registration option.
        </p>
      </div>
      <DistrictGrid />
    </main>
  );
}
