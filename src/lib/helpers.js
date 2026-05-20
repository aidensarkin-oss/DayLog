export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function scoreColor(score) {
  if (score >= 80) return '#5a8c5a';
  if (score >= 60) return '#e07a3a';
  if (score >= 40) return '#b5854a';
  return '#b05050';
}

export function scoreLabel(score) {
  if (score >= 80) return 'great';
  if (score >= 60) return 'good';
  if (score >= 40) return 'okay';
  return 'rough';
}

export function getStreak(entries, goalId, target, sortedAscDates) {
  let streak = 0;
  for (const d of [...sortedAscDates].reverse()) {
    const actual = entries[d]?.parsed?.goalActuals?.[goalId];
    if (actual != null && actual >= target) streak++;
    else break;
  }
  return streak;
}

export function sortedDates(entries) {
  return Object.keys(entries).sort();
}

export function last7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function rollingAvg(entries, sortedAscDates, n = 7) {
  const recents = sortedAscDates.slice(-n);
  if (!recents.length) return 0;
  const scores = recents.map(d => entries[d]?.productivity ?? 0);
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

export function goalCompletionRate(entries, goalId, target, sortedAscDates) {
  const logged = sortedAscDates.filter(d => entries[d]?.parsed?.goalActuals?.[goalId] != null);
  if (!logged.length) return 0;
  const met = logged.filter(d => (entries[d]?.parsed?.goalActuals?.[goalId] ?? 0) >= target);
  return Math.round((met.length / logged.length) * 100);
}

export function shortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' });
}
