import Arc from './Arc';

export default function GoalCard({ goal, actual }) {
  const { label, unit, target, icon, color } = goal;
  const pct = actual != null ? Math.min(100, Math.round((actual / target) * 100)) : 0;
  const met = actual != null && actual >= target;
  const partial = actual != null && actual > 0 && actual < target;
  const logged = actual != null;

  const statusLabel = !logged ? 'not logged' : met ? 'met ✓' : 'partial';
  const statusColor = !logged ? '#a89880' : met ? '#5a8c5a' : '#e07a3a';

  return (
    <div
      className="goal-card"
      style={{
        border: met ? `2px solid ${color}` : '2px solid #e8dcc8',
        boxShadow: met ? `0 0 12px ${color}40` : 'none',
      }}
    >
      <div className="goal-card-top">
        <Arc pct={pct} color={color} size={64} sw={6} />
        <div className="goal-card-info">
          <span className="goal-icon">{icon}</span>
          <span className="goal-label">{label}</span>
          <span className="goal-actual">
            {logged ? actual : '—'}
            <span className="goal-sep"> / </span>
            {target} <span className="goal-unit">{unit}</span>
          </span>
        </div>
      </div>
      <div className="goal-bar-track">
        <div className="goal-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="goal-status" style={{ color: statusColor }}>{statusLabel}</span>
    </div>
  );
}
