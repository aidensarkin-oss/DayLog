import { useEffect, useRef } from 'react';

export default function Arc({ pct = 0, color = '#e07a3a', size = 80, sw = 7 }) {
  const circleRef = useRef(null);
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(1, Math.max(0, pct / 100)));

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = circ;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.transition = 'stroke-dashoffset 0.9s cubic-bezier(.4,0,.2,1)';
        el.style.strokeDashoffset = offset;
      });
    });
  }, [offset, circ]);

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e8dcc8" strokeWidth={sw} />
      <circle
        ref={circleRef}
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ}
      />
    </svg>
  );
}
