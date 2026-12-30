"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { onFrame } from "@/lib/ticker";

const MAN =
  "M41 3 47-5 49 1 57-5 57 2 66 0 63 6 70 9 65 13 67 22 63 28Q61 35 56 37L57 43 72 49Q78 53 79 64L83 88 77 96 78 106Q88 116 99 119 84 126 72 121L70 124 71 158 74 188 82 193 82 197 63 197 61 160 57 128 53 128 49 160 46 197 29 197 29 193 36 189 37 158 35 122 28 120 31 98 24 90 28 64Q29 53 35 49L48 43 48 37Q41 34 40 27L36 22 39 16 34 12 40 10Z";

const WINDOWS =
  "M706 824h5v6h-5zM722 838h5v6h-5zM790 822h5v6h-5zM806 836h5v6h-5zM902 830h5v6h-5zM962 846h5v6h-5zM1024 836h5v6h-5zM1100 836h5v6h-5zM1118 850h5v6h-5z";

/** Outline of one scarf tail streaming from the neck, `t` seconds into the wind. */
function scarfTail(t: number, length: number, width: number, drop: number, from = 0, to = 1) {
  const STEPS = 8;
  const upper: string[] = [];
  const lower: string[] = [];
  for (let i = 0; i <= STEPS; i++) {
    const s = i / STEPS;
    const x = 58 + s * length;
    const y = 41 + s * drop + Math.sin(t * 3.1 - s * 5 + drop * 0.1) * 8 * s;
    const w = width * (1 - s * 0.72);
    upper.push(`${x.toFixed(1)} ${(y - w / 2 + w * from).toFixed(1)}`);
    lower.unshift(`${x.toFixed(1)} ${(y - w / 2 + w * to).toFixed(1)}`);
  }
  return `M${upper.join("L")}L${lower.join("L")}Z`;
}

const SCARF = [
  (t: number) => scarfTail(t + 0.6, 62, 13, 27),
  (t: number) => scarfTail(t, 90, 15, -4),
  (t: number) => scarfTail(t, 90, 15, -4, 0, 0.34), // moonlit upper edge
];

/** How far each layer moves: px with the pointer (x, y), and the share of the scroll it lags behind. */
const DEPTH: Record<string, [x: number, y: number, scroll: number]> = {
  sky: [-5, -3, 0.42],
  far: [-11, -5, 0.3],
  near: [-22, -8, 0.18],
  back: [-14, 0, 0.12],
  front: [-30, 0, 0],
};

/**
 * The painted dusk behind the name. The images are already small, so they skip the optimizer,
 * whose first run would leave the sky blank for seconds. Layers follow the pointer and the
 * scroll, and the scarf flutters; all of it runs only while the hero is on screen, and never
 * under reduced motion.
 */
export function HeroScene() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = [...el.querySelectorAll<HTMLElement>("[data-depth]")].map((node) => ({
      node,
      depth: DEPTH[node.dataset.depth!],
    }));
    const tails = [...el.querySelectorAll<SVGPathElement>("[data-tail]")];
    const title = el.parentElement?.querySelector<HTMLElement>("[data-hero-title]");
    let stop: (() => void) | undefined;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const draw = (now: number, dt: number) => {
      const ease = 1 - Math.exp(-dt * 3.5); // the same feel at 60 and 144 Hz
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      const scroll = Math.max(0, window.scrollY);
      for (const { node, depth } of layers) {
        const dy = y * depth[1] + scroll * depth[2];
        node.style.transform = `translate3d(${(x * depth[0]).toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
      if (title) {
        title.style.transform = `translate3d(0, ${(scroll * 0.2).toFixed(2)}px, 0)`;
        title.style.opacity = Math.max(0, 1 - scroll / (window.innerHeight * 0.6)).toFixed(3);
      }
      tails.forEach((tail, i) => tail.setAttribute("d", SCARF[i](now / 1000)));
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const observer = new IntersectionObserver(([entry]) => {
      stop?.();
      stop = entry.isIntersecting ? onFrame(draw) : undefined;
    });

    observer.observe(el);
    window.addEventListener("pointermove", onPointer);
    return () => {
      stop?.();
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="scene" ref={root} aria-hidden="true">
      <div className="layer" data-depth="sky">
        <Image src="/scene/sky.webp" alt="" fill unoptimized preload />
      </div>
      <div className="comet" />
      <div className="layer layer-far" data-depth="far">
        <Image src="/scene/clouds-far.webp" alt="" fill unoptimized loading="eager" />
      </div>
      <div className="layer layer-near" data-depth="near">
        <Image src="/scene/clouds-near.webp" alt="" fill unoptimized loading="eager" />
      </div>
      <div className="layer-town" data-depth="back">
        <svg className="town" viewBox="0 0 1920 900">
          <path
            fill="#a3727f"
            d="M700 900V806h30v-22h34v30h22v-46h40v-22h6v22h14v52h24v-28h44v-40h8v40h18v44h26v-62h36v36h30v-20h24v-30h5v30h19v48h34v-26h42v82z"
          />
          <path
            fill="#4d4a72"
            d="M640 900V832h52v-18h44v28h38v-34h54v26h30v14h62v-30h40v22h56v-14h48v30h34v-26h54v18h60v52z"
          />
          <path className="town-lights" fill="#f8d9a8" d={WINDOWS} />
        </svg>
      </div>
      <div className="layer-town" data-depth="front">
        <svg className="town" viewBox="0 0 1920 900">
          <g stroke="#070d22" fill="none">
            <path strokeWidth="11" d="M1090 940V560" />
            <path strokeWidth="7" d="M1036 588h108M1048 622h84" />
            <path strokeWidth="5" d="M1046 588v-13M1070 588v-13M1112 588v-13M1134 588v-13" />
            <path
              strokeWidth="2.2"
              d="M1046 575Q560 740-20 540T-1100 540M1070 575Q560 780-20 580T-1100 580M1112 575Q1500 690 1940 500T3000 500M1134 575Q1500 720 1940 540T3000 540M1056 622Q560 830-20 640T-1100 640M1124 622Q1500 770 1940 590T3000 590"
            />
            <path
              strokeWidth="4"
              d="M560 822h260M1000 822h360M560 838h260M1000 838h360M562 820v40M612 820v40M664 820v40M716 820v40M768 820v40M818 820v40M1002 820v40M1052 820v40M1102 820v40M1152 820v40M1202 820v40M1252 820v40M1302 820v40M1358 820v40"
            />
          </g>
          <path fill="#070d22" d="M1072 640h36v46h-36zM-1200 960V872H560v-14h800v14h1800v88z" />
          <g transform="translate(846 636) scale(1.13)">
            <path d={MAN} fill="#f7c9a0" transform="translate(1.6 -.8)" />
            <path d={MAN} fill="#0a1230" />
            <path data-tail d={SCARF[0](0)} fill="#a34b4c" />
            <path data-tail d={SCARF[1](0)} fill="#c25f58" />
            <path data-tail d={SCARF[2](0)} fill="#f3ab8c" />
            <path d="M41 35Q52 43 64 33L66 45Q53 54 41 46Z" fill="#c25f58" />
          </g>
        </svg>
      </div>
    </div>
  );
}
