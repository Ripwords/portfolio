<script setup lang="ts">
import { createFish, koi, orbit, ripple, swim, type Fish, type Point } from "~/lib/pond";

const canvas = useTemplateRef("canvas");
const pond = useTemplateRef("pond");
const reduced = usePreferredReducedMotion();
const visible = useElementVisibility(canvas);
const page = useDocumentVisibility();
const active = computed(
  () => visible.value && page.value === "visible" && reduced.value !== "reduce",
);

let home: Point = { x: 0, y: 0 };
let fish: Fish[] = [];
let pointer: Point | undefined;
let ring: Point | undefined;
let ringStart = 0;
let followUntil = 0;
let restAt = 0;
let elapsed = 0;
let last = 0;
let frame = 0;
const initialPhase = Math.random() * Math.PI * 2;

function draw(dt: number) {
  const ctx = canvas.value?.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  const center = pointer && elapsed < followUntil ? pointer : home;
  if (ring && elapsed - ringStart < 1.3) ripple(ctx, ring, (elapsed - ringStart) / 1.3, 30);
  else ripple(ctx, { x: home.x - 19, y: home.y + 20 }, (elapsed * 0.22 + 0.45) % 1, 19);
  ripple(ctx, { x: home.x + 18, y: home.y - 22 }, (elapsed * 0.22 + 0.8) % 1, 16);
  fish.forEach((f, i) => {
    const phase =
      initialPhase + elapsed * 0.24 + i * Math.PI + 0.32 * Math.sin(elapsed * 0.6 + i * 2);
    swim(f, orbit(center, phase), dt, i);
    koi(ctx, f, i);
  });
}

function tick(now: number) {
  frame = 0;
  if (!active.value) return;
  if (now - last >= 1000 / 30) {
    const dt = Math.min((now - last) / 1000, 0.08);
    last = now;
    elapsed += dt;
    draw(dt);
  }
  const returning = fish.some((f) => Math.hypot(f.x - home.x, f.y - home.y) > 29);
  if (elapsed < restAt || returning) frame = requestAnimationFrame(tick);
}

function wake(seconds: number) {
  restAt = elapsed + seconds;
  if (!frame && active.value) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}

function follow(event: PointerEvent) {
  const el = canvas.value;
  if (!active.value || !el) return;
  const rect = el.getBoundingClientRect();
  const point = {
    x: ((event.clientX - rect.left) * el.width) / rect.width,
    y: ((event.clientY - rect.top) * el.height) / rect.height,
  };
  if (!pointer || event.type === "pointerdown" || elapsed - ringStart > 0.75) {
    ring = point;
    ringStart = elapsed;
  }
  // Keep both fish inside the hero when the pointer is near an edge.
  pointer = {
    x: Math.max(42, Math.min(el.width - 42, point.x)),
    y: Math.max(40, Math.min(el.height - 40, point.y)),
  };
  followUntil = elapsed + 5;
  wake(7);
}

function returnHome(event: PointerEvent) {
  if (event.pointerType !== "touch") followUntil = elapsed;
}
defineExpose({ follow, returnHome });

function reset() {
  const el = canvas.value;
  const disk = pond.value?.getBoundingClientRect();
  if (!el || !disk?.width) return;
  const rect = el.getBoundingClientRect();
  const pixel = disk.width / 100;
  el.width = Math.round(rect.width / pixel);
  el.height = Math.round(rect.height / pixel);
  home = { x: (disk.left - rect.left) / pixel + 50, y: (disk.top - rect.top) / pixel + 50 };
  pointer = ring = undefined;
  fish = [0, 1].map((i) => createFish(home, initialPhase + elapsed * 0.24 + i * Math.PI));
  draw(0);
}

useResizeObserver([canvas, pond], reset);
onMounted(() => {
  watch(
    active,
    () => {
      cancelAnimationFrame(frame);
      frame = 0;
      reset();
      if (active.value) wake(4.5);
    },
    { immediate: true },
  );
});
onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>

<template>
  <div ref="pond" class="pond" aria-hidden="true" />
  <canvas ref="canvas" aria-hidden="true" />
</template>

<style scoped>
.pond,
canvas {
  position: absolute;
  pointer-events: none;
  z-index: -1;
}
.pond {
  width: clamp(218px, 21vw, 290px);
  right: calc(50% - min(23vw, 318px));
  transform: translateX(50%);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--pond);
}
canvas {
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  mask-image: linear-gradient(to right, rgba(0, 0, 0, 0.19) 49%, black 63%);
}
@media (max-width: 767px) {
  .pond {
    width: min(21vw, 104px);
    transform: none;
    right: 5%;
    top: 30px;
  }
  canvas {
    mask-image: radial-gradient(
      circle min(21vw, 104px) at calc(95% - min(10.5vw, 52px)) calc(30px + min(10.5vw, 52px)),
      black 50%,
      rgba(0, 0, 0, 0.2) 95%
    );
  }
}
</style>
