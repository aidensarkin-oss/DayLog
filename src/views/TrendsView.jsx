import ScoreRing from '../components/ScoreRing';
import { scoreColor, rollingAvg, goalCompletionRate, sortedDates, formatDate, shortDate } from '../lib/helpers';

export default function TrendsView({ entries, goals, onPickDate }) {
  const allDates = sortedDates(entries);
  const avg = rollingAvg(entries, allDates, 7);
  const maxScore = Math.max(...allDates.map(d => entries[d]?.productivity ?? 0), 1);

  return (
    <div className="view-page fade-up">
      <div className="view-header">
        <div>
          <h2 className="view-title">Trends</h2>
          <p className="view-subtitle">7-day rolling average</p>
        </div>
        <ScoreRing score={avg} size={80} />
      </div>

      {allDates.length === 0 ? (
        <div className="empty-state">
          <p>No entries yet. Start logging to see your trends!</p>
        </div>
      ) : (
        <>
          <section className="section-block">
            <h3 className="section-heading">Daily Scores</h3>
            <div className="bar-chart">
              {allDates.slice(-14).map(d => {
                const score = entries[d]?.productivity ?? 0;
                const heightPct = (score / maxScore) * 100;
                return (
                  <button key={d} className="bar-col" onClick={() => onPickDate(d)} title={`${formatDate(d)}: ${score}`}>
                    <div
                      className="bar-fill"
                      style={{ height: `${heightPct}%`, background: scoreColor(score) }}
                    />
                    <span className="bar-label">{shortDate(d)}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="section-block">
            <h3 className="section-heading">Goal Completion Rates</h3>
            {goals.map(g => {
              const rate = goalCompletionRate(entries, g.id, g.target, allDates);
              return (
                <div key={g.id} className="rate-row">
                  <span className="rate-label">{g.icon} {g.label}</span>
                  <div className="rate-track">
                    <div className="rate-fill" style={{ width: `${rate}%`, background: g.color }} />
                  </div>
                  <span className="rate-pct">{rate}%</span>
                </div>
              );
            })}
          </section>

          <section className="section-block">
            <h3 className="section-heading">Day Breakdown</h3>
            <div className="breakdown-table-wrap">
              <table className="breakdown-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Score</th>
                    <th>Mood</th>
                    <th>Workout</th>
                    <th>Goals Met</th>
                  </tr>
                </thead>
                <tbody>
                  {[...allDates].reverse().map(d => {
                    const e = entries[d];
                    const score = e?.productivity ?? 0;
                    const metCount = goals.filter(g => {
                      const actual = e?.parsed?.goalActuals?.[g.id];
                      return actual != null && actual >= g.target;
                    }).length;
                    return (
                      <tr key={d} className="breakdown-row" onClick={() => onPickDate(d)} style={{ cursor: 'pointer' }}>
                        <td>{formatDate(d)}</td>
                        <td style={{ color: scoreColor(score), fontWeight: 600 }}>{score > 0 ? score : '—'}</td>
                        <td>{e?.parsed?.mood || '—'}</td>
                        <td className="workout-cell">{e?.parsed?.workout ? e.parsed.workout.slice(0, 30) + (e.parsed.workout.length > 30 ? '…' : '') : '—'}</td>
                        <td>{metCount}/{goals.length}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
