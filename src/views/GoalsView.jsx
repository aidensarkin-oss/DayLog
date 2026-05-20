import GoalCard from '../components/GoalCard';
import { formatDate, getStreak, sortedDates, last7Days, shortDate } from '../lib/helpers';

export default function GoalsView({ date, entries, goals, onEditGoals }) {
  const entry = entries[date];
  const allDates = sortedDates(entries);
  const last7 = last7Days();

  const metCount = goals.filter(g => {
    const actual = entry?.parsed?.goalActuals?.[g.id];
    return actual != null && actual >= g.target;
  }).length;

  function cellStyle(goal, d) {
    const actual = entries[d]?.parsed?.goalActuals?.[goal.id];
    if (actual == null) return { background: '#f0e8dc', opacity: 0.4 };
    if (actual >= goal.target) return { background: goal.color };
    if (actual > 0) return { background: goal.color, opacity: 0.4 };
    return { background: '#f0e8dc', opacity: 0.4 };
  }

  return (
    <div className="view-page fade-up">
      <div className="view-header">
        <div>
          <h2 className="view-date">{formatDate(date)}</h2>
          <p className="view-subtitle">{metCount}/{goals.length} goals met today</p>
        </div>
      </div>

      <div className="goals-grid">
        {goals.map(g => (
          <GoalCard
            key={g.id}
            goal={g}
            actual={entry?.parsed?.goalActuals?.[g.id] ?? null}
          />
        ))}
      </div>

      {allDates.length > 0 && (
        <>
          <section className="section-block">
            <h3 className="section-heading">🔥 Streaks</h3>
            <table className="streak-table">
              <tbody>
                {goals.map(g => {
                  const streak = getStreak(entries, g.id, g.target, allDates);
                  return (
                    <tr key={g.id}>
                      <td className="streak-icon">{g.icon}</td>
                      <td className="streak-label">{g.label}</td>
                      <td className="streak-val">
                        {streak > 0 ? `${streak} day${streak > 1 ? 's' : ''} 🔥` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>

          <section className="section-block">
            <h3 className="section-heading">📅 7-Day Heatmap</h3>
            <div className="heatmap">
              <div className="heatmap-dates">
                <div className="heatmap-label-cell" />
                {last7.map(d => (
                  <div key={d} className="heatmap-date-cell">{shortDate(d)}</div>
                ))}
              </div>
              {goals.map(g => (
                <div key={g.id} className="heatmap-row">
                  <div className="heatmap-goal-label">{g.icon} {g.label}</div>
                  {last7.map(d => (
                    <div key={d} className="heatmap-cell" style={cellStyle(g, d)} title={`${g.label} on ${shortDate(d)}`} />
                  ))}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <button className="add-goal-btn dashed" onClick={onEditGoals}>✎ Edit Goals & Targets</button>
    </div>
  );
}
