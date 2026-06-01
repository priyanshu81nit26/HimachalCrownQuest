import { ActivityShowcase } from "@/components/ActivityShowcase";
import { QualificationTimeline } from "@/components/QualificationTimeline";

export default function ActivitiesPage() {
  return (
    <main className="page-shell">
      <div className="section-head wide-head">
        <p className="eyebrow">Activities</p>
        <h1>Marathon, modelling, and intellect debate</h1>
        <p>
          These three domains run as a progressive selection journey: marathon first,
          debate second, modelling last.
        </p>
      </div>
      <ActivityShowcase />
      <QualificationTimeline />
    </main>
  );
}
