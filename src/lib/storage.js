const ENTRIES_KEY = 'daylog_entries';
const GOALS_KEY = 'daylog_goals';
const ONBOARDED_KEY = 'daylog_onboarded';

export const DEFAULT_GOALS = [
  { id: 'calories', label: 'Calories', unit: 'kcal', target: 2000, icon: '🔥', color: '#e07a3a' },
  { id: 'protein',  label: 'Protein',  unit: 'g',    target: 100,  icon: '🥩', color: '#5a8c5a' },
  { id: 'activity', label: 'Activity', unit: 'min',  target: 30,   icon: '⚡', color: '#4a7ab5' },
  { id: 'water',    label: 'Water',    unit: 'oz',   target: 64,   icon: '💧', color: '#4a9a9a' },
  { id: 'sleep',    label: 'Sleep',    unit: 'hrs',  target: 8,    icon: '🌙', color: '#7a5ab5' },
  { id: 'steps',    label: 'Steps',    unit: 'steps',target: 8000, icon: '👟', color: '#b5854a' },
];

export function getEntries() {
  try {
    return JSON.parse(localStorage.getItem(ENTRIES_KEY) || '{}');
  } catch { return {}; }
}

export function setEntries(entries) {
  localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
}

export function getEntry(dateStr) {
  return getEntries()[dateStr] || null;
}

export function setEntry(dateStr, entry) {
  const entries = getEntries();
  entries[dateStr] = entry;
  setEntries(entries);
}

export function getGoals() {
  try {
    const stored = JSON.parse(localStorage.getItem(GOALS_KEY));
    return stored && stored.length ? stored : DEFAULT_GOALS;
  } catch { return DEFAULT_GOALS; }
}

export function setGoals(goals) {
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
}

export function isOnboarded() {
  return localStorage.getItem(ONBOARDED_KEY) === 'true';
}

export function setOnboarded() {
  localStorage.setItem(ONBOARDED_KEY, 'true');
}
