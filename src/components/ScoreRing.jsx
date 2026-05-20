import { useEffect, useRef } from 'react';
import { scoreColor } from '../lib/helpers';

export default function ScoreRing({ score = 0, size = 100 }) {
  const circleRef = useRef(null);
  const sw = size * 0.09;
  const r = (size - sw) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(100, Math.max(0, score));
  const offset = circ * (1 - pct / 100);
  const color = scoreColor(score);
  const fontSize = size * 0.28;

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
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e8dcc8" strokeWidth={sw} />
      <circle
        ref={circleRef}
        cx={size/2} cy={size/2} r={r}
        fill="none" stroke={color} strokeWidth={sw}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={circ}
      />
      <text
        x={size/2} y={size/2}
        textAnchor="middle"
        dominantBaseline="central"
        style={{
          transform: `rotate(90deg) translate(0, -${size}px)`,
          transformOrigin: `${size/2}px ${size/2}px`,
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: `${fontSize}px`,
          fontWeight: 600,
          fill: color,
        }}
      >
        {score}
      </text>
    </svg>
  );
}
