import { formatDate, scoreColor } from '../lib/helpers';

export default function Sidebar({ dates, entries, goals, selDate, onPick, onClose }) {
  const sorted = [...dates].sort((a, b) => b.localeCompare(a));

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-title">DayLog</span>
        {onClose && (
          <button className="sidebar-close" onClick={onClose} aria-label="Close">✕</button>
        )}
      </div>
      <div className="sidebar-list">
        {sorted.length === 0 && (
          <p className="sidebar-empty">No entries yet.<br />Start logging your day!</p>
        )}
        {sorted.map(d => {
          const entry = entries[d];
          const score = entry?.productivity ?? 0;
          const metCount = goals.filter(g => {
            const actual = entry?.parsed?.goalActuals?.[g.id];
            return actual != null && actual >= g.target;
          }).length;
          const color = score > 0 ? scoreColor(score) : '#a89880';

          return (
            <button
              key={d}
              className={`sidebar-item${selDate === d ? ' selected' : ''}`}
              onClick={() => onPick(d)}
            >
              <span className="sidebar-date">{formatDate(d)}</span>
              <div className="sidebar-meta">
                {score > 0 && (
                  <span className="sidebar-score" style={{ color }}>{score}</span>
                )}
                <span className="sidebar-goals">{metCount}/{goals.length} goals</span>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
