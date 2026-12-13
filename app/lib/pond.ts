export type Point = { x: number; y: number };
type Pose = Point & { angle: number };
export type Fish = Pose & {
  speed: number;
  beat: number;
  drift: number;
  pace: number;
  changeIn: number;
};
type Context = CanvasRenderingContext2D;
const { cos, sin, round, PI } = Math;

export function ripple(ctx: Context, point: Point, age: number, radius: number) {
  ctx.fillStyle = `rgba(126,149,177,${(1 - age) * 0.75})`;
  for (let i = 0; i < 130; i++) {
    const a = (i / 130) * PI * 2;
    if (sin(a * 3 + age) > -0.65)
      ctx.fillRect(
        round(point.x + cos(a) * radius * age),
        round(point.y + sin(a) * radius * age * 0.58),
        1,
        1,
      );
  }
}

// Half-width of each slice from the head to the fork of the tail.
const widths = [
  1, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 3, 3, 3,
];

export function orbit(center: Point, phase: number): Pose {
  return {
    x: center.x + cos(phase) * 23,
    y: center.y + sin(phase) * 20,
    angle: Math.atan2(20 * cos(phase), -23 * sin(phase)),
  };
}

export function createFish(center: Point, phase: number): Fish {
  return {
    ...orbit(center, phase),
    speed: 0,
    beat: Math.random() * PI * 2,
    drift: 0,
    pace: 1,
    changeIn: 0,
  };
}

export function swim(fish: Fish, target: Pose, dt: number, index: number) {
  fish.changeIn -= dt;
  if (fish.changeIn <= 0) {
    fish.changeIn = 1.8 + Math.random() * 3.2;
    fish.drift = (Math.random() - 0.5) * 0.85;
    fish.pace = 0.62 + Math.random() * 0.38;
  }
  const dx = target.x - fish.x,
    dy = target.y - fish.y;
  const distance = Math.hypot(dx, dy);
  const heading = distance > 2 ? Math.atan2(dy, dx) : target.angle;
  const turn = heading - fish.angle + fish.drift * Math.min(1, distance / 15);
  const difference = Math.atan2(sin(turn), cos(turn));
  const maxTurn = dt * (index ? 1.65 : 1.85);
  fish.angle += Math.max(-maxTurn, Math.min(maxTurn, difference));

  // The pointer only sets a destination. Speed is in pond pixels per second.
  const cruise = index ? 18 : 22;
  const speed =
    Math.min(cruise * fish.pace, distance * 1.25) * (0.35 + 0.65 * Math.max(0, cos(difference)));
  fish.speed += (speed - fish.speed) * (1 - Math.exp(-dt * 2));
  fish.beat += dt * (1.6 + fish.speed * 0.14);
  fish.x += cos(fish.angle) * fish.speed * dt;
  fish.y += sin(fish.angle) * fish.speed * dt;
}

export function koi(ctx: Context, { x, y, angle, beat }: Fish, index: number) {
  const scale = index ? 0.95 : 1.12;
  const mark = index ? "#46546d" : "#c86540";

  // Sample the curved fish on the canvas pixel grid to avoid gaps as it turns.
  const dx = cos(angle) / scale,
    dy = sin(angle) / scale;
  for (let u = -21; u <= 21; u++) {
    for (let v = -21; v <= 21; v++) {
      const i = round(12 - u * dx - v * dy);
      const width = widths[i];
      if (width === undefined) continue;
      const bend = sin(beat - i * 0.19) * (i / 30) ** 2 * 5;
      const j = round(v * dx - u * dy - bend);
      const side = Math.abs(j);
      const fin = i >= 7 && i <= 11 ? Math.max(0, round(3 + sin(beat) * 0.7 - (11 - i) * 0.5)) : 0;
      if (side > width + fin || (i > 26 && side < i - 26)) continue;
      const spot =
        (i > 1 && i < 7 && j < 3) ||
        (i - 12) ** 2 + (j + 2) ** 2 < 13 ||
        (i > 15 && i < 21 && j >= 0);
      let color = spot ? mark : "#fffaf0";
      if (index && i > 7 && i < 11) color = "#de905a";
      if (side > width || i > 23) color = "#f6ecd5";
      if (j === width) color = spot ? (index ? "#323a49" : "#a64b32") : "#c9bda8";
      if (i === 3 && side === 3) color = "#242736";
      ctx.fillStyle = "rgba(53,63,84,.14)";
      ctx.fillRect(round(x) + u + 2, round(y) + v + 3, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(round(x) + u, round(y) + v, 1, 1);
    }
  }
}
