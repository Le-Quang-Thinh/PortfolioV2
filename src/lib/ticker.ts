type Tick = (now: number, dt: number) => void;

const ticks: { order: number; run: Tick }[] = [];
let frame = 0;
let last = 0;

function loop(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  for (const tick of [...ticks]) tick.run(now, dt);
  frame = requestAnimationFrame(loop);
}

/**
 * Runs `run` every frame, lowest `order` first, in one shared requestAnimationFrame. The smooth
 * scroll goes first, so everything tied to the scroll position moves in that same frame.
 */
export function onFrame(run: Tick, order = 1) {
  const entry = { order, run };
  ticks.push(entry);
  ticks.sort((a, b) => a.order - b.order);
  if (ticks.length === 1) {
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }
  return () => {
    ticks.splice(ticks.indexOf(entry), 1);
    if (ticks.length === 0) cancelAnimationFrame(frame);
  };
}
