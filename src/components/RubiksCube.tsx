"use client";
import { useEffect, useRef, useState } from "react";

type Vec = [number, number, number];
type Move = { axis: 0 | 1 | 2; layer: -1 | 1; turn: 1 | -1 };
type Cubie = { position: Vec; rotation: number[] };

const SIZE = 60;
const FACES = [
  { axis: 0, side: 1, color: "#b8322a", transform: "rotateY(90deg)" },
  { axis: 0, side: -1, color: "#dd7a26", transform: "rotateY(-90deg)" },
  { axis: 1, side: -1, color: "#f3efe4", transform: "rotateX(90deg)" },
  { axis: 1, side: 1, color: "#e5bd3c", transform: "rotateX(-90deg)" },
  { axis: 2, side: 1, color: "#2a8a5b", transform: "" },
  { axis: 2, side: -1, color: "#2563a8", transform: "rotateY(180deg)" },
];
const START: Vec[] = [-1, 0, 1]
  .flatMap((x) => [-1, 0, 1].flatMap((y) => [-1, 0, 1].map((z): Vec => [x, y, z])))
  .filter((position) => position.some((value) => value !== 0));

const solved = (): Cubie[] =>
  START.map((position) => ({ position, rotation: [1, 0, 0, 0, 1, 0, 0, 0, 1] }));

// Quarter turn about an axis, matching the direction of CSS rotateX/Y/Z.
function quarter(axis: number, s: number) {
  if (axis === 0) return [1, 0, 0, 0, 0, -s, 0, s, 0];
  if (axis === 1) return [0, 0, s, 0, 1, 0, -s, 0, 0];
  return [0, -s, 0, s, 0, 0, 0, 0, 1];
}
const multiply = (a: number[], b: number[]) =>
  a.map((_, i) => [0, 1, 2].reduce((sum, k) => sum + a[Math.floor(i / 3) * 3 + k] * b[k * 3 + (i % 3)], 0));
const apply = (m: number[], v: Vec) =>
  [0, 1, 2].map((r) => m[r * 3] * v[0] + m[r * 3 + 1] * v[1] + m[r * 3 + 2] * v[2]) as Vec;

function css({ position: [x, y, z], rotation: m }: Cubie) {
  return `matrix3d(${[
    m[0], m[3], m[6], 0, m[1], m[4], m[7], 0, m[2], m[5], m[8], 0, x * SIZE, y * SIZE, z * SIZE, 1,
  ].join(",")})`;
}
const INITIAL = solved().map(css);

export default function RubiksCube() {
  const cube = useRef<HTMLDivElement>(null);
  const cubies = useRef<Cubie[]>(solved());
  const history = useRef<Move[]>([]);
  const view = useRef({ x: -26, y: -38 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const alive = useRef(true);
  const [busy, setBusy] = useState(false);
  const [scrambled, setScrambled] = useState(false);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  function animate({ axis, layer, turn }: Move, duration: number) {
    const nodes = Array.from(cube.current?.children ?? []) as HTMLElement[];
    const moving = cubies.current.flatMap((cubie, i) => (cubie.position[axis] === layer ? [i] : []));
    const base = moving.map((i) => css(cubies.current[i]));
    const name = ["rotateX", "rotateY", "rotateZ"][axis];

    return new Promise<void>((resolve) => {
      const start = performance.now();
      const frame = (now: number) => {
        if (!alive.current) return resolve();
        const t = duration === 0 ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
        if (t < 1) {
          const angle = 90 * turn * t * (2 - t);
          moving.forEach((i, n) => (nodes[i].style.transform = `${name}(${angle}deg) ${base[n]}`));
          requestAnimationFrame(frame);
          return;
        }
        const matrix = quarter(axis, turn);
        moving.forEach((i) => {
          const { position, rotation } = cubies.current[i];
          cubies.current[i] = { position: apply(matrix, position), rotation: multiply(matrix, rotation) };
          nodes[i].style.transform = css(cubies.current[i]);
        });
        resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  async function play(moves: Move[], speed: number) {
    setBusy(true);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const move of moves) await animate(move, still ? 0 : speed);
    setBusy(false);
  }

  async function scramble() {
    const moves: Move[] = [];
    while (moves.length < 16) {
      const move: Move = {
        axis: Math.floor(Math.random() * 3) as Move["axis"],
        layer: Math.random() < 0.5 ? -1 : 1,
        turn: Math.random() < 0.5 ? -1 : 1,
      };
      const last = moves.at(-1);
      if (last?.axis !== move.axis) moves.push(move);
    }
    history.current.push(...moves);
    setScrambled(true);
    await play(moves, 240);
  }

  async function solve() {
    const moves = history.current.reverse().map((move) => ({ ...move, turn: -move.turn as Move["turn"] }));
    history.current = [];
    await play(moves, 300);
    setScrambled(false);
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        role="img"
        aria-label={scrambled ? "A scrambled Rubik's cube" : "A solved Rubik's cube"}
        className="flex h-80 w-full max-w-sm cursor-grab touch-pan-y select-none items-center justify-center active:cursor-grabbing"
        style={{ perspective: 900 }}
        onPointerDown={(event) => {
          drag.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current || !cube.current) return;
          view.current.y += (event.clientX - drag.current.x) * 0.5;
          view.current.x = Math.max(-89, Math.min(89, view.current.x - (event.clientY - drag.current.y) * 0.5));
          drag.current = { x: event.clientX, y: event.clientY };
          cube.current.style.transform = `rotateX(${view.current.x}deg) rotateY(${view.current.y}deg)`;
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <div
          ref={cube}
          className="relative h-0 w-0"
          style={{ transformStyle: "preserve-3d", transform: "rotateX(-26deg) rotateY(-38deg)" }}
        >
          {START.map((position, i) => (
            <div
              key={position.join()}
              className="absolute"
              style={{ transformStyle: "preserve-3d", transform: INITIAL[i] }}
            >
              {FACES.map((face) => (
                <div
                  key={face.color}
                  className="absolute bg-[#0a0f12] p-[3px]"
                  style={{
                    width: SIZE,
                    height: SIZE,
                    left: -SIZE / 2,
                    top: -SIZE / 2,
                    backfaceVisibility: "hidden",
                    transform: `${face.transform} translateZ(${SIZE / 2}px)`,
                  }}
                >
                  {position[face.axis] === face.side && (
                    <div data-sticker={face.color} className="h-full w-full rounded-md" style={{ background: face.color }} />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={busy}
        onClick={scrambled ? solve : scramble}
        className="button min-w-36 justify-center disabled:opacity-50"
      >
        {scrambled ? "Solve it" : "Scramble it"}
      </button>
    </div>
  );
}
