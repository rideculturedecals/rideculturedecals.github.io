import { useEffect, useMemo, useRef, useState } from 'react';

const DEPTH_LAYERS = 14;
const LAYER_PX = 1.7;

const OUTLINE =
  'M 25 0 H 235 Q 260 0 260 25 V 295 Q 260 320 235 320 H 25 Q 0 320 0 295 V 25 Q 0 0 25 0 Z';

function ventPath(cx: number, cy: number, r: number) {
  return `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
}

const VENTS = [
  ventPath(38, 36, 10),
  ventPath(222, 36, 10),
  ventPath(130, 30, 8),
  ventPath(38, 284, 10),
  ventPath(222, 284, 10),
].join(' ');

/** One flat layer of the plate, with real holes punched through. */
function PlateLayer({ fill, stroke, front = false }: { fill: string; stroke?: string; front?: boolean }) {
  return (
    <svg viewBox="0 0 260 320" className="h-full w-full" style={{ overflow: 'visible' }}>
      <path
        d={`${OUTLINE} ${VENTS}`}
        fillRule="evenodd"
        fill={fill}
        stroke={stroke}
        strokeWidth={front ? 3 : 1.2}
      />
      {front && (
        <g>
          <path
            d="M 25 8 H 235 Q 252 8 252 25 V 295 Q 252 312 235 312 H 25 Q 8 312 8 295 V 25 Q 8 8 25 8 Z"
            fill="none"
            stroke="#f04e12"
            strokeWidth="4"
          />
          <text
            x="130"
            y="122"
            textAnchor="middle"
            fontFamily="Anton, sans-serif"
            fontSize="44"
            letterSpacing="4"
            fill="#191611"
          >
            RIDE
          </text>
          <text
            x="130"
            y="164"
            textAnchor="middle"
            fontFamily="Anton, sans-serif"
            fontSize="44"
            letterSpacing="2"
            fill="#191611"
          >
            CULTURE
          </text>
          <rect x="56" y="180" width="148" height="10" fill="#f04e12" />
          <text
            x="130"
            y="216"
            textAnchor="middle"
            fontFamily="Anton, sans-serif"
            fontSize="24"
            letterSpacing="8"
            fill="#191611"
          >
            DECALS
          </text>
          <text
            x="130"
            y="248"
            textAnchor="middle"
            fontFamily="Barlow, sans-serif"
            fontWeight="700"
            fontSize="11"
            letterSpacing="2"
            fill="#c93c08"
          >
            VENTED • REAL TITANIUM • SUR-RON READY
          </text>
          {/* gloss sweep */}
          <path d="M 8 60 L 90 8 H 140 L 8 110 Z" fill="rgba(255,255,255,0.45)" />
        </g>
      )}
    </svg>
  );
}

export default function Plate3D() {
  const [dragging, setDragging] = useState(false);
  const rot = useRef({ x: -14, y: 26 });
  const vel = useRef({ x: 0, y: 0 });
  const last = useRef({ x: 0, y: 0, t: 0 });
  const lastMove = useRef(Date.now());
  const raf = useRef(0);
  const node = useRef<HTMLDivElement>(null);

  const layers = useMemo(() => Array.from({ length: DEPTH_LAYERS }, (_, i) => i), []);

  useEffect(() => {
    const tick = () => {
      const r = rot.current;
      const v = vel.current;
      if (dragging) {
        r.x = Math.max(-75, Math.min(75, r.x + v.x));
        r.y += v.y;
        v.x *= 0.55;
        v.y *= 0.55;
      } else {
        r.x = Math.max(-75, Math.min(75, r.x + v.x));
        r.y += v.y;
        v.x *= 0.95;
        v.y *= 0.95;
        if (Date.now() - lastMove.current > 2600 && Math.abs(v.y) < 0.35 && Math.abs(v.x) < 0.2) {
          r.y += 0.22;
          r.x += (-14 - r.x) * 0.012;
        }
      }
      if (node.current) {
        node.current.style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [dragging]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.target as HTMLElement).closest('.plate3d')?.setPointerCapture?.(e.pointerId);
    last.current = { x: e.clientX, y: e.clientY, t: Date.now() };
    vel.current = { x: 0, y: 0 };
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const now = Date.now();
    const dx = e.clientX - last.current.x;
    const dy = e.clientY - last.current.y;
    vel.current = { x: -(dy * 0.38), y: dx * 0.42 };
    rot.current.y += dx * 0.42;
    rot.current.x = Math.max(-75, Math.min(75, rot.current.x - dy * 0.38));
    last.current = { x: e.clientX, y: e.clientY, t: now };
    lastMove.current = now;
  };

  const endDrag = () => {
    setDragging(false);
    lastMove.current = Date.now();
  };

  return (
    <div className="plate-stage no-touch-scroll relative mx-auto h-[420px] w-full max-w-[360px] md:h-[500px] md:max-w-[420px]">
      {/* floor shadow */}
      <div
        className={`absolute left-1/2 top-[86%] h-12 w-64 -translate-x-1/2 rounded-full bg-ink/30 blur-2xl transition-opacity duration-300 ${
          dragging ? 'opacity-40' : 'opacity-80'
        }`}
      />
      <div
        ref={node}
        role="img"
        aria-label="Drag to rotate the Ride Culture vented plate in 3D"
        className="plate3d absolute inset-0"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        style={{ transform: 'rotateX(-14deg) rotateY(26deg)' }}
      >
        {layers.map((i) => {
          const back = i === DEPTH_LAYERS - 1;
          return (
            <div
              key={i}
              className="absolute inset-0"
              style={{ transform: `translateZ(${-i * LAYER_PX}px)` }}
            >
              <PlateLayer
                fill={back ? '#23201b' : '#b7b1a2'}
                stroke={back ? '#141210' : '#a29c8d'}
              />
            </div>
          );
        })}
        <div className="absolute inset-0" style={{ transform: `translateZ(${LAYER_PX}px)` }}>
          <PlateLayer fill="#f7f4ec" stroke="#d8d2c2" front />
        </div>
      </div>

      {/* drag hint */}
      <div
        className={`pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 transition-opacity duration-500 ${
          dragging ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-cream shadow-lg">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 12h8M8 12l3-3M8 12l3 3M16 12l-3-3M16 12l-3 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Drag to rotate
        </div>
      </div>
    </div>
  );
}
