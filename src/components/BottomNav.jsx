export default function BottomNav({ view, onNav }) {
  const tabs = [
    { id: 'log',    label: 'Log',    icon: '📓' },
    { id: 'goals',  label: 'Goals',  icon: '🎯' },
    { id: 'trends', label: 'Trends', icon: '📈' },
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(t => (
        <button
          key={t.id}
          className={`bottom-nav-tab${view === t.id ? ' active' : ''}`}
          onClick={() => onNav(t.id)}
        >
          <span className="tab-icon">{t.icon}</span>
          <span className="tab-label">{t.label}</span>
          {view === t.id && <span className="tab-dot" />}
        </button>
      ))}
    </nav>
  );
}
