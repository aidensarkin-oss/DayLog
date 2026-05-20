import { useState, useRef, useEffect } from 'react';
import ScoreRing from '../components/ScoreRing';
import GoalCard from '../components/GoalCard';
import { formatDate, scoreColor } from '../lib/helpers';

export default function LogView({ date, entry, goals, onSubmit }) {
  const [mode, setMode] = useState('type');
  const [text, setText] = useState('');
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);
  const srRef = useRef(null);

  const hasContent = (mode === 'type' ? text : transcript).trim().length > 0;
  const parsed = entry?.parsed;

  function startRecording() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('Voice input requires Chrome or Edge.'); return; }
    const r = new SR();
    r.continuous = true;
    r.interimResults = true;
    r.lang = 'en-US';
    r.onresult = (e) => {
      let final = '';
      for (let i = 0; i < e.results.length; i++)
        if (e.results[i].isFinal) final += e.results[i][0].transcript + ' ';
      setTranscript(final);
    };
    r.onerror = () => setRecording(false);
    r.onend = () => setRecording(false);
    srRef.current = r;
    r.start();
    setRecording(true);
  }

  function stopRecording() {
    srRef.current?.stop();
    setRecording(false);
  }

  function toggleRecording() {
    recording ? stopRecording() : startRecording();
  }

  useEffect(() => { return () => srRef.current?.stop(); }, []);

  async function handleSubmit() {
    const raw = mode === 'type' ? text : transcript;
    if (!raw.trim()) return;
    setLoading(true);
    await onSubmit(raw.trim());
    setLoading(false);
    setText('');
    setTranscript('');
  }

  function handleRelog() {
    setText('');
    setTranscript('');
  }

  const scoreVal = entry?.productivity ?? 0;

  return (
    <div className="view-page fade-up">
      <div className="view-header">
        <div>
          <h2 className="view-date">{formatDate(date)}</h2>
          <p className="view-subtitle">How was your day?</p>
        </div>
        {scoreVal > 0 && <ScoreRing score={scoreVal} size={80} />}
      </div>

      {!parsed ? (
        <div className="log-input-area">
          <div className="mode-toggle">
            <button className={`mode-btn${mode === 'type' ? ' active' : ''}`} onClick={() => setMode('type')}>✏️ Type</button>
            <button className={`mode-btn${mode === 'voice' ? ' active' : ''}`} onClick={() => setMode('voice')}>🎙️ Voice</button>
          </div>

          <div className="hint-pills">
            {goals.map(g => (
              <span key={g.id} className="hint-pill" style={{ borderColor: g.color, color: g.color }}>
                {g.icon} {g.target} {g.unit}
              </span>
            ))}
          </div>

          {mode === 'type' ? (
            <textarea
              className="log-textarea"
              placeholder="Tell me about your day… what time did you wake up, what did you eat, any workouts, highlights, how are you feeling?"
              value={text}
              onChange={e => setText(e.target.value)}
              rows={7}
            />
          ) : (
            <div className="voice-area">
              <p className="voice-note">Voice requires Chrome/Edge on HTTPS</p>
              <div className="mic-container">
                {recording && <div className="mic-pulse" />}
                <button
                  className={`mic-btn${recording ? ' recording' : ''}`}
                  onClick={toggleRecording}
                  aria-label={recording ? 'Stop recording' : 'Start recording'}
                >
                  🎙️
                </button>
              </div>
              {transcript && (
                <p className="live-transcript">{transcript}</p>
              )}
              {!transcript && !recording && (
                <p className="voice-prompt">Tap the mic to start</p>
              )}
            </div>
          )}

          {loading ? (
            <div className="loading-block">
              <div className="spinner" />
              <p className="loading-text">Claude is reading your day…</p>
            </div>
          ) : (
            <button
              className="btn-primary submit-btn"
              disabled={!hasContent}
              onClick={handleSubmit}
            >
              Analyze My Day →
            </button>
          )}
        </div>
      ) : (
        <div className="parsed-result fade-up">
          <div className="goals-grid">
            {goals.map(g => (
              <GoalCard key={g.id} goal={g} actual={parsed.goalActuals?.[g.id] ?? null} />
            ))}
          </div>

          <div className="stats-row">
            {parsed.wakeTime && <div className="stat-pill"><span className="stat-label">Wake</span><span className="stat-val">{parsed.wakeTime}</span></div>}
            {parsed.bedTime  && <div className="stat-pill"><span className="stat-label">Bed</span><span className="stat-val">{parsed.bedTime}</span></div>}
            {parsed.sleep    && <div className="stat-pill"><span className="stat-label">Sleep</span><span className="stat-val">{parsed.sleep}</span></div>}
            {parsed.mood     && <div className="stat-pill"><span className="stat-label">Mood</span><span className="stat-val" style={{ color: scoreColor(scoreVal) }}>{parsed.mood}</span></div>}
          </div>

          {parsed.workout && (
            <div className="section-block">
              <h4 className="section-heading">⚡ Workout</h4>
              <p className="section-text">{parsed.workout}</p>
            </div>
          )}

          {parsed.meals?.length > 0 && (
            <div className="section-block">
              <h4 className="section-heading">🍽️ Nutrition</h4>
              <div className="nutrition-pills">
                {parsed.meals.map((m, i) => <span key={i} className="nutrition-pill">{m}</span>)}
              </div>
            </div>
          )}

          {parsed.highlights?.length > 0 && (
            <div className="section-block">
              <h4 className="section-heading">✨ Highlights</h4>
              <ul className="bullet-list">
                {parsed.highlights.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </div>
          )}

          {parsed.todos?.length > 0 && (
            <div className="section-block">
              <h4 className="section-heading">📋 Tomorrow</h4>
              <ul className="bullet-list todo-list">
                {parsed.todos.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}

          <div className="raw-entry">
            <p className="raw-text">{entry.raw}</p>
          </div>

          <button className="btn-ghost relog-btn" onClick={handleRelog}>↺ Re-log this day</button>
        </div>
      )}
    </div>
  );
}
