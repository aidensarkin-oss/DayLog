import { useState } from 'react';

const EMPTY_GOAL = { id: '', label: '', unit: '', target: '', icon: '⭐', color: '#e07a3a' };

export default function GoalsModal({ goals, onSave, onClose }) {
  const [draft, setDraft] = useState(goals.map(g => ({ ...g })));
  const [adding, setAdding] = useState(false);
  const [newGoal, setNewGoal] = useState({ ...EMPTY_GOAL });

  function updateGoal(idx, field, value) {
    setDraft(prev => prev.map((g, i) => i === idx ? { ...g, [field]: value } : g));
  }

  function deleteGoal(idx) {
    setDraft(prev => prev.filter((_, i) => i !== idx));
  }

  function addGoal() {
    if (!newGoal.label || !newGoal.target) return;
    const id = newGoal.id || newGoal.label.toLowerCase().replace(/\s+/g, '_');
    setDraft(prev => [...prev, { ...newGoal, id, target: Number(newGoal.target) }]);
    setNewGoal({ ...EMPTY_GOAL });
    setAdding(false);
  }

  function handleSave() {
    onSave(draft.map(g => ({ ...g, target: Number(g.target) })));
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box pop-in">
        <div className="modal-header">
          <h2 className="modal-title">Goals & Targets</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {draft.map((g, idx) => (
            <div key={g.id} className="modal-goal-row">
              <input
                className="goal-input goal-icon-input"
                value={g.icon}
                onChange={e => updateGoal(idx, 'icon', e.target.value)}
                maxLength={2}
              />
              <input
                className="goal-input goal-label-input"
                value={g.label}
                onChange={e => updateGoal(idx, 'label', e.target.value)}
                placeholder="Label"
              />
              <input
                className="goal-input goal-target-input"
                type="number"
                value={g.target}
                onChange={e => updateGoal(idx, 'target', e.target.value)}
                placeholder="Target"
              />
              <input
                className="goal-input goal-unit-input"
                value={g.unit}
                onChange={e => updateGoal(idx, 'unit', e.target.value)}
                placeholder="Unit"
              />
              <input
                className="goal-input goal-color-input"
                type="color"
                value={g.color}
                onChange={e => updateGoal(idx, 'color', e.target.value)}
              />
              <button className="goal-delete-btn" onClick={() => deleteGoal(idx)}>✕</button>
            </div>
          ))}

          {adding ? (
            <div className="modal-goal-row adding">
              <input className="goal-input goal-icon-input" value={newGoal.icon} onChange={e => setNewGoal(p => ({ ...p, icon: e.target.value }))} maxLength={2} />
              <input className="goal-input goal-label-input" value={newGoal.label} onChange={e => setNewGoal(p => ({ ...p, label: e.target.value }))} placeholder="Name" />
              <input className="goal-input goal-target-input" type="number" value={newGoal.target} onChange={e => setNewGoal(p => ({ ...p, target: e.target.value }))} placeholder="Target" />
              <input className="goal-input goal-unit-input" value={newGoal.unit} onChange={e => setNewGoal(p => ({ ...p, unit: e.target.value }))} placeholder="Unit" />
              <input className="goal-input goal-color-input" type="color" value={newGoal.color} onChange={e => setNewGoal(p => ({ ...p, color: e.target.value }))} />
              <button className="goal-add-confirm-btn" onClick={addGoal}>✓</button>
            </div>
          ) : (
            <button className="add-goal-btn" onClick={() => setAdding(true)}>+ Add Custom Goal</button>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSave}>Save Goals</button>
        </div>
      </div>
    </div>
  );
}
