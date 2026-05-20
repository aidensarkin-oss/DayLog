export default function Onboarding({ onStart, onSetupGoals }) {
  const features = [
    { icon: '🎙️', title: 'Voice or Text', desc: 'Dictate your day naturally or type it out.' },
    { icon: '🤖', title: 'AI-Powered', desc: 'Claude extracts insights, goals & mood automatically.' },
    { icon: '🎯', title: 'Goal Tracking', desc: 'Track calories, sleep, steps and any custom metric.' },
    { icon: '📈', title: 'Trends', desc: 'See your productivity patterns over time.' },
  ];

  return (
    <div className="onboarding-page fade-up">
      <div className="onboarding-inner">
        <div className="onboarding-logo">
          <span className="logo-mark">📓</span>
          <h1 className="logo-name">DayLog</h1>
        </div>
        <p className="onboarding-tagline">Your day, understood.</p>

        <div className="feature-grid">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="onboarding-ctas">
          <button className="btn-primary btn-lg" onClick={onStart}>Start Logging Today</button>
          <button className="btn-ghost btn-lg" onClick={onSetupGoals}>⚙ Set Up My Goals First</button>
        </div>
      </div>
    </div>
  );
}
