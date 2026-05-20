import { useState, useEffect } from 'react';
import Onboarding from './views/Onboarding';
import LogView from './views/LogView';
import GoalsView from './views/GoalsView';
import TrendsView from './views/TrendsView';
import BottomNav from './components/BottomNav';
import Sidebar from './components/Sidebar';
import GoalsModal from './components/GoalsModal';
import { getEntries, setEntry, getGoals, setGoals, isOnboarded, setOnboarded } from './lib/storage';
import { todayStr, sortedDates } from './lib/helpers';

export default function App() {
  const [onboarded, setOnboardedState] = useState(isOnboarded);
  const [view, setView] = useState('log');
  const [selDate, setSelDate] = useState(todayStr());
  const [entries, setEntries] = useState(getEntries);
  const [goals, setGoalsState] = useState(getGoals);
  const [showGoalsModal, setShowGoalsModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const allDates = sortedDates(entries);

  function saveGoals(newGoals) {
    setGoalsState(newGoals);
    setGoals(newGoals);
  }

  async function handleSubmit(raw) {
    const pending = { raw, parsed: null, productivity: 0, loading: true, error: null };
    setEntries(prev => {
      const next = { ...prev, [selDate]: pending };
      setEntry(selDate, pending);
      return next;
    });

    try {
      const res = await fetch('/api/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw, goals }),
      });
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const parsed = await res.json();

      const entry = {
        raw,
        parsed,
        productivity: parsed.productivity ?? 0,
        loading: false,
        error: null,
      };
      setEntries(prev => {
        const next = { ...prev, [selDate]: entry };
        setEntry(selDate, entry);
        return next;
      });
    } catch (err) {
      const errEntry = {
        raw,
        parsed: null,
        productivity: 0,
        loading: false,
        error: err.message,
      };
      setEntries(prev => {
        const next = { ...prev, [selDate]: errEntry };
        setEntry(selDate, errEntry);
        return next;
      });
    }
  }

  function handleOnboardingStart() {
    setOnboarded();
    setOnboardedState(true);
  }

  function handleOnboardingGoals() {
    setOnboarded();
    setOnboardedState(true);
    setShowGoalsModal(true);
  }

  function handlePickDate(d) {
    setSelDate(d);
    setView('log');
    setSidebarOpen(false);
  }

  function handleTrendsPickDate(d) {
    setSelDate(d);
    setView('log');
  }

  if (!onboarded) {
    return (
      <div className="app-root">
        <Onboarding onStart={handleOnboardingStart} onSetupGoals={handleOnboardingGoals} />
        {showGoalsModal && (
          <GoalsModal goals={goals} onSave={saveGoals} onClose={() => setShowGoalsModal(false)} />
        )}
      </div>
    );
  }

  const currentEntry = entries[selDate] || null;

  return (
    <div className="app-root">
      <div className="desktop-sidebar">
        <Sidebar
          dates={allDates}
          entries={entries}
          goals={goals}
          selDate={selDate}
          onPick={handlePickDate}
        />
      </div>

      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}>
          <div className="sidebar-drawer" onClick={e => e.stopPropagation()}>
            <Sidebar
              dates={allDates}
              entries={entries}
              goals={goals}
              selDate={selDate}
              onPick={handlePickDate}
              onClose={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="main-content">
        <header className="mobile-header">
          <button className="hamburger" onClick={() => setSidebarOpen(true)} aria-label="Menu">☰</button>
          <span className="mobile-logo">📓 DayLog</span>
          <button className="header-goals-btn" onClick={() => setShowGoalsModal(true)}>⚙</button>
        </header>

        <nav className="desktop-nav">
          {['log', 'goals', 'trends'].map(v => (
            <button
              key={v}
              className={`desktop-nav-tab${view === v ? ' active' : ''}`}
              onClick={() => setView(v)}
            >
              {v === 'log' ? '📓 Log' : v === 'goals' ? '🎯 Goals' : '📈 Trends'}
            </button>
          ))}
          <button className="desktop-goals-btn" onClick={() => setShowGoalsModal(true)}>⚙ Goals</button>
        </nav>

        <main className="main-inner">
          {view === 'log' && (
            <LogView
              date={selDate}
              entry={currentEntry}
              goals={goals}
              onSubmit={handleSubmit}
            />
          )}
          {view === 'goals' && (
            <GoalsView
              date={selDate}
              entries={entries}
              goals={goals}
              onEditGoals={() => setShowGoalsModal(true)}
            />
          )}
          {view === 'trends' && (
            <TrendsView
              entries={entries}
              goals={goals}
              onPickDate={handleTrendsPickDate}
            />
          )}
        </main>

        <BottomNav view={view} onNav={setView} />
      </div>

      {showGoalsModal && (
        <GoalsModal
          goals={goals}
          onSave={saveGoals}
          onClose={() => setShowGoalsModal(false)}
        />
      )}
    </div>
  );
}
