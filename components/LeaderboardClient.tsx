"use client";

import { useMemo, useState } from "react";
import { districts, districtLeaderboard, finaleLeaderboard } from "@/lib/data";

export function LeaderboardClient({ initialDistrict }: { initialDistrict?: string }) {
  const [scope, setScope] = useState(initialDistrict || "finale");
  const rows = useMemo(() => (scope === "finale" ? finaleLeaderboard().slice(0, 30) : districtLeaderboard(scope)), [scope]);

  return (
    <section className="leaderboard-panel">
      <div className="leaderboard-toolbar">
        <div>
          <p className="eyebrow">Live rankings</p>
          <h1>Leaderboards</h1>
        </div>
        <label>
          Scope
          <select value={scope} onChange={(event) => setScope(event.target.value)}>
            <option value="finale">Overall finale</option>
            {districts.map((district) => (
              <option key={district.slug} value={district.slug}>
                {district.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="leaderboard-table-wrap">
        <table className="leaderboard-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Candidate</th>
              <th>District</th>
              <th>Activity</th>
              <th>Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.district}-${row.rank}-${row.candidate}`}>
                <td>
                  <span className="rank">{row.rank}</span>
                </td>
                <td>{row.candidate}</td>
                <td>{row.district}</td>
                <td>{row.activity}</td>
                <td>{row.score}</td>
                <td>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
