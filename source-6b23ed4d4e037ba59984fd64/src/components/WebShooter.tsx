import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Crosshair, Sparkles } from 'lucide-react';
import { hudAudio } from '../utils/hudAudio';

const WebVisualEffects = lazy(() => import('./WebVisualEffects'));

interface WebStrandFrame {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface WebShooterProps {
  active: boolean;
  effectsEnabled: boolean;
  reducedMotion: boolean;
  onModeChange: (enabled: boolean) => void;
  onEffectsChange: (enabled: boolean) => void;
}

interface WebTargetProps {
  targetId: string;
  className?: string;
  children: ReactNode;
}

export function WebModeToggle({
  active,
  onToggle,
}: {
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-describedby="web-controls-help"
      data-web-shooter-control=""
      onClick={onToggle}
      className="web-control-button"
      style={{ borderColor: active ? 'var(--suit-secondary)' : 'var(--suit-border)' }}
    >
      <Crosshair className="h-4 w-4" aria-hidden="true" />
      <span>Web Mode {active ? 'On' : 'Off'}</span>
    </button>
  );
}

export function WebTarget({ targetId, className = '', children }: WebTargetProps) {
  return (
    <div data-web-target={targetId} className={className}>
      {children}
    </div>
  );
}

export function WebSwingCard({ targetId, className = '', children }: WebTargetProps) {
  return (
    <WebTarget targetId={targetId} className={`web-swing-card ${className}`}>
      {children}
    </WebTarget>
  );
}

export function WebShooter({
  active,
  effectsEnabled,
  reducedMotion,
  onModeChange,
  onEffectsChange,
}: WebShooterProps) {
  const [customCursor, setCustomCursor] = useState(false);
  const [hasVisuals, setHasVisuals] = useState(false);
  const [strand, setStrand] = useState<WebStrandFrame | null>(null);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [cursorTrail, setCursorTrail] = useState<{ x: number; y: number }[]>([]);
  const [cursorTargeted, setCursorTargeted] = useState(false);
  const strandTimerRef = useRef<number | null>(null);
  const impactTimerRef = useRef<number | null>(null);
  const cursorTrailTimerRef = useRef<number | null>(null);
  const impactedTargetRef = useRef<HTMLElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const pendingCursorRef = useRef({ x: 0, y: 0 });
  const pendingTargetRef = useRef(false);
  const previousCursorRef = useRef({ x: 0, y: 0 });
  const shotIdRef = useRef(0);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-web-cursor',
      String(customCursor && effectsEnabled && !reducedMotion)
    );
    return () => document.documentElement.removeAttribute('data-web-cursor');
  }, [customCursor, effectsEnabled, reducedMotion]);

  useEffect(() => {
    if (!effectsEnabled || reducedMotion || !customCursor) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pendingCursorRef.current = { x: event.clientX, y: event.clientY };
      pendingTargetRef.current =
        event.target instanceof Element &&
        Boolean(event.target.closest('a, button, [role="button"], [data-web-target]'));
      if (cursorTrailTimerRef.current !== null) {
        window.clearTimeout(cursorTrailTimerRef.current);
      }
      cursorTrailTimerRef.current = window.setTimeout(() => {
        setCursorTrail([]);
        cursorTrailTimerRef.current = null;
      }, 120);
      if (animationFrameRef.current !== null) return;
      animationFrameRef.current = window.requestAnimationFrame(() => {
        animationFrameRef.current = null;
        const nextPosition = pendingCursorRef.current;
        const previousPosition = previousCursorRef.current;
        if (Math.hypot(nextPosition.x - previousPosition.x, nextPosition.y - previousPosition.y) > 8) {
          setCursorTrail((trail) => [previousPosition, ...trail].slice(0, 3));
        }
        previousCursorRef.current = nextPosition;
        setCursorPosition(pendingCursorRef.current);
        setCursorTargeted(pendingTargetRef.current);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
      if (cursorTrailTimerRef.current !== null) {
        window.clearTimeout(cursorTrailTimerRef.current);
        cursorTrailTimerRef.current = null;
      }
    };
  }, [customCursor, effectsEnabled, reducedMotion]);

  useEffect(() => {
    if (!effectsEnabled) return;

    const handleClick = (event: MouseEvent) => {
      if (event.button !== 0 || !event.target || !(event.target instanceof Element)) return;
      if (event.target.closest('[data-web-shooter-control]')) return;
      const shiftClick = event.shiftKey;
      const modeClick = active && event.detail > 0;
      if (!shiftClick && !modeClick) return;

      const target =
        event.target.closest('[data-web-target]') ??
        (shiftClick || modeClick ? event.target.closest('button, a, [role="button"]') : null);
      if (!(target instanceof HTMLElement)) return;

      const bounds = target.getBoundingClientRect();
      const startX = event.clientX;
      const startY = event.clientY;
      const corners = [
        { x: bounds.left, y: bounds.top },
        { x: bounds.right, y: bounds.top },
        { x: bounds.left, y: bounds.bottom },
        { x: bounds.right, y: bounds.bottom },
      ];
      const endpoint = corners.reduce((farthest, corner) =>
        Math.hypot(corner.x - startX, corner.y - startY) >
        Math.hypot(farthest.x - startX, farthest.y - startY)
          ? corner
          : farthest
      );

      setHasVisuals(true);
      setStrand({
        id: ++shotIdRef.current,
        startX,
        startY,
        endX: endpoint.x,
        endY: endpoint.y,
      });
      hudAudio.play('web-shoot');

      if (impactedTargetRef.current) {
        impactedTargetRef.current.classList.remove('web-target-impact');
      }
      if (impactTimerRef.current !== null) {
        window.clearTimeout(impactTimerRef.current);
      }
      impactedTargetRef.current = target;
      target.classList.remove('web-target-impact');
      void target.offsetWidth;
      target.classList.add('web-target-impact');
      impactTimerRef.current = window.setTimeout(() => {
        target.classList.remove('web-target-impact');
        if (impactedTargetRef.current === target) impactedTargetRef.current = null;
        impactTimerRef.current = null;
      }, reducedMotion ? 150 : 600);

      if (strandTimerRef.current !== null) {
        window.clearTimeout(strandTimerRef.current);
      }
      strandTimerRef.current = window.setTimeout(() => {
        setStrand(null);
        strandTimerRef.current = null;
      }, reducedMotion ? 150 : 650);
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [active, effectsEnabled, reducedMotion]);

  useEffect(
    () => () => {
      if (strandTimerRef.current !== null) window.clearTimeout(strandTimerRef.current);
      if (impactTimerRef.current !== null) window.clearTimeout(impactTimerRef.current);
      if (cursorTrailTimerRef.current !== null) window.clearTimeout(cursorTrailTimerRef.current);
      if (impactedTargetRef.current) {
        impactedTargetRef.current.classList.remove('web-target-impact');
      }
    },
    []
  );

  const showCursor =
    customCursor &&
    effectsEnabled &&
    !reducedMotion &&
    window.matchMedia('(pointer: fine)').matches;

  return (
    <>
      <div className="fixed bottom-4 left-4 z-[45] flex flex-wrap items-center gap-2">
        <p id="web-controls-help" className="sr-only">
          With Web Mode on, click an action to fire a web. With it off, hold Shift and left-click
          an action. Regular navigation and keyboard activation are preserved.
        </p>
        <WebModeToggle active={active} onToggle={() => onModeChange(!active)} />
        <button
          type="button"
          aria-pressed={effectsEnabled}
          aria-describedby="web-controls-help"
          data-web-shooter-control=""
          onClick={() => onEffectsChange(!effectsEnabled)}
          className="web-control-button"
          style={{ borderColor: effectsEnabled ? 'var(--suit-secondary)' : 'var(--suit-border)' }}
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>Effects {effectsEnabled ? 'On' : 'Off'}</span>
        </button>
        <button
          type="button"
          aria-pressed={customCursor}
          aria-describedby="web-controls-help"
          data-web-shooter-control=""
          onClick={() => {
            setCustomCursor((enabled) => !enabled);
            setHasVisuals(true);
          }}
          className="web-control-button hidden sm:inline-flex"
          style={{ borderColor: customCursor ? 'var(--suit-secondary)' : 'var(--suit-border)' }}
        >
          <Crosshair className="h-4 w-4" aria-hidden="true" />
          <span>Reticle {customCursor ? 'On' : 'Off'}</span>
        </button>
      </div>

      {hasVisuals && (
        <Suspense fallback={null}>
          <WebVisualEffects
            strand={strand}
            cursor={cursorPosition}
            cursorTrail={cursorTrail}
            cursorTargeted={cursorTargeted}
            cursorVisible={showCursor}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      )}
    </>
  );
}
