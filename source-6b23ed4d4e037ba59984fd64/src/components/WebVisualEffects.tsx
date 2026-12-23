import type { CSSProperties } from 'react';

interface WebStrandFrame {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface WebVisualEffectsProps {
  strand: WebStrandFrame | null;
  cursor: { x: number; y: number };
  cursorTrail: { x: number; y: number }[];
  cursorTargeted: boolean;
  cursorVisible: boolean;
  reducedMotion: boolean;
}

function WebStrand({ frame }: { frame: WebStrandFrame }) {
  const dx = frame.endX - frame.startX;
  const dy = frame.endY - frame.startY;
  const length = Math.max(1, Math.hypot(dx, dy));
  const curve = Math.min(42, length * 0.12);
  const controlX = (frame.startX + frame.endX) / 2 - (dy / length) * curve;
  const controlY = (frame.startY + frame.endY) / 2 + (dx / length) * curve;

  return (
    <g key={frame.id}>
      <path
        d={`M ${frame.startX} ${frame.startY} Q ${controlX} ${controlY} ${frame.endX} ${frame.endY}`}
        pathLength="1"
        className="web-strand-path"
      />
      <circle cx={frame.endX} cy={frame.endY} r="3" className="web-impact-core" />
      {Array.from({ length: 7 }, (_, index) => {
        const angle = (index / 7) * Math.PI * 2;
        const style = {
          '--burst-x': `${Math.cos(angle) * 22}px`,
          '--burst-y': `${Math.sin(angle) * 22}px`,
        } as CSSProperties;
        return (
          <circle
            key={index}
            cx={frame.endX}
            cy={frame.endY}
            r="1.5"
            className="web-impact-particle"
            style={style}
          />
        );
      })}
    </g>
  );
}

export default function WebVisualEffects({
  strand,
  cursor,
  cursorTrail,
  cursorTargeted,
  cursorVisible,
  reducedMotion,
}: WebVisualEffectsProps) {
  return (
    <>
      {strand && (
        <svg
          className={`web-effects-overlay${reducedMotion ? ' web-effects-reduced' : ''}`}
          viewBox={`0 0 ${window.innerWidth} ${window.innerHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <WebStrand frame={strand} />
        </svg>
      )}
      {cursorVisible &&
        cursorTrail.map((point, index) => (
          <div
            key={`${index}-${point.x}-${point.y}`}
            className="web-cursor-trail"
            style={{
              opacity: 0.2 - index * 0.05,
              transform: `translate3d(${point.x - 2}px, ${point.y - 2}px, 0)`,
            }}
            aria-hidden="true"
          />
        ))}
      {cursorVisible && (
        <div
          className={`web-targeting-reticle${cursorTargeted ? ' web-targeting-reticle-attached' : ''}`}
          style={{ transform: `translate3d(${cursor.x - 12}px, ${cursor.y - 12}px, 0)` }}
          aria-hidden="true"
        >
          <span />
        </div>
      )}
    </>
  );
}
