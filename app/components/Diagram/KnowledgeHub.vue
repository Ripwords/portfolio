<script setup lang="ts">
const figure = useTemplateRef("figure");
const { width } = useElementSize(figure);
const narrow = computed(() => width.value > 0 && width.value < 840);
const arrow = useId();

// The graph is the same at both sizes. Re-route its branches on phones
// so the two search paths stay side by side at a readable size.
type Box = [x: number, y: number, width: number, height: number];
interface Node {
  title: string;
  lines: string[];
  wide: Box;
  small: Box;
  tone?: "store" | "merge" | "output";
}
const nodes: Node[] = [
  {
    title: "Site content",
    lines: ["Web pages, PDFs", "and Office files"],
    wide: [14, 50, 164, 86],
    small: [75, 44, 170, 78],
  },
  {
    title: "Bun worker",
    lines: ["Crawl, extract", "and split text"],
    wide: [218, 50, 164, 86],
    small: [75, 150, 170, 78],
  },
  {
    title: "Draft revision",
    lines: ["Build indexes", "and reuse vectors"],
    wide: [422, 50, 168, 86],
    small: [75, 256, 170, 78],
  },
  {
    title: "Published content",
    lines: ["One revision per source", "+ staff entries"],
    tone: "store",
    wide: [752, 50, 250, 86],
    small: [53, 408, 214, 82],
  },
  {
    title: "Drupal",
    lines: ["Visitor’s site"],
    wide: [14, 294, 122, 76],
    small: [8, 568, 124, 74],
  },
  {
    title: "Elysia API",
    lines: ["Site access", "and AI budget"],
    wide: [166, 289, 150, 86],
    small: [174, 566, 138, 78],
  },
  {
    title: "Keyword search",
    lines: ["BM25 by field"],
    wide: [376, 235, 164, 76],
    small: [10, 722, 140, 76],
  },
  {
    title: "Vector search",
    lines: ["pgvector · HNSW"],
    wide: [376, 353, 164, 76],
    small: [170, 722, 140, 76],
  },
  {
    title: "Merge results",
    lines: ["Reciprocal rank", "fusion (RRF)"],
    tone: "merge",
    wide: [596, 289, 162, 86],
    small: [76, 837, 168, 78],
  },
  {
    title: "Site search",
    lines: ["Ranked results", "and excerpts"],
    tone: "output",
    wide: [816, 230, 186, 86],
    small: [8, 958, 144, 90],
  },
  {
    title: "AI chat",
    lines: ["Stream an answer", "with citations"],
    tone: "output",
    wide: [816, 348, 186, 86],
    small: [168, 958, 144, 90],
  },
];
const layout = computed(() =>
  nodes.map((node) => {
    const [x, y, w, h] = narrow.value ? node.small : node.wide;
    return { ...node, x, y, w, h };
  }),
);
const widePaths = [
  "M178 93H216",
  "M382 93H420",
  "M590 93H750",
  "M877 136V166Q877 174 869 174H548Q540 174 540 182V203",
  "M136 332H164",
  "M316 332H347V273H374",
  "M347 332V391H374",
  "M540 273H566V332H594",
  "M540 391H566V332",
  "M758 332H787V273H814",
  "M787 332V391H814",
];
const smallPaths = [
  "M160 122V148",
  "M160 228V254",
  "M160 334V406",
  "M53 449H12Q4 449 4 457V664Q4 672 12 672H78V688",
  "M132 605H172",
  "M243 644V670H160V708H80V720",
  "M160 708H240V720",
  "M80 798V817H160V835",
  "M240 798V817H160",
  "M160 915V936H80V956",
  "M160 936H240V956",
];
</script>

<template>
  <figure ref="figure" class="hub-map" aria-label="SBF AI Knowledge Hub architecture">
    <svg
      :class="{ narrow }"
      :viewBox="narrow ? '0 0 320 1062' : '0 0 1020 466'"
      role="img"
      aria-label="Publishing and retrieval"
      :aria-describedby="arrow + '-description'"
    >
      <desc :id="arrow + '-description'">
        A Bun worker crawls site content into a draft. Automatic checks or staff approval publish it
        to PostgreSQL. Drupal requests reach Elysia. The API searches published passages by keyword
        and meaning, merges their ranks and returns results or streams a cited chat answer.
      </desc>
      <defs>
        <marker :id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0 0L7 3.5L0 7Z" fill="currentColor" />
        </marker>
      </defs>
      <g class="headings">
        <text :x="narrow ? 16 : 14" y="24">Publishing</text>
        <text :x="narrow ? 16 : 14" :y="narrow ? 541 : 226">Visitor requests</text>
      </g>
      <rect v-if="!narrow" class="database" x="355" y="205" width="424" height="244" rx="10" />
      <rect v-else class="database" x="1" y="690" width="318" height="237" rx="10" />
      <text
        class="store-label"
        :x="narrow ? 230 : 609"
        :y="narrow ? 685 : 199"
        text-anchor="middle"
      >
        PostgreSQL
      </text>
      <g class="wires">
        <path
          v-for="(path, i) in narrow ? smallPaths : widePaths"
          :key="i"
          :d="path"
          :marker-end="i === 8 ? undefined : 'url(#' + arrow + ')'"
        />
      </g>
      <g text-anchor="middle" class="edge-label">
        <text :x="narrow ? 227 : 671" :y="narrow ? 365 : 72">Auto-publish</text>
        <text :x="narrow ? 227 : 671" :y="narrow ? 384 : 117">or staff review</text>
      </g>
      <g
        v-for="node in layout"
        :key="node.title"
        :transform="'translate(' + node.x + ' ' + node.y + ')'"
        text-anchor="middle"
        :class="node.tone"
      >
        <rect :width="node.w" :height="node.h" rx="6" />
        <text class="node-title" :x="node.w / 2" :y="node.h / 2 + 5 - node.lines.length * 10">
          {{ node.title }}
        </text>
        <text
          v-for="(line, i) in node.lines"
          :key="line"
          class="sub"
          :x="node.w / 2"
          :y="node.h / 2 + 27 - node.lines.length * 10 + i * 18"
        >
          {{ line }}
        </text>
      </g>
    </svg>
    <figcaption>
      Keyword search still works if the embedding service times out or the site reaches its monthly
      AI budget.
    </figcaption>
  </figure>
</template>

<style scoped>
.hub-map {
  margin-block: 1.5rem;
  border-block: 1px solid var(--border);
  padding-block: 1.25rem;
  color: var(--foreground);
}
svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
}
text {
  font-size: 14px;
  fill: currentColor;
}
.headings text {
  font-size: 18px;
  font-weight: 600;
}
.store-label {
  font-weight: 600;
}
rect {
  fill: var(--card);
  stroke: color-mix(in srgb, currentColor 36%, transparent);
}
.database {
  fill: var(--secondary);
  stroke-dasharray: 5 4;
}
.wires {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
}
.node-title {
  font-size: 16px;
  font-weight: 600;
}
.sub,
.edge-label {
  color: var(--muted-foreground);
}
.store rect,
.merge rect {
  fill: color-mix(in srgb, var(--clay) 9%, var(--background));
  stroke: var(--clay);
}
.output rect {
  fill: var(--pond);
  stroke: none;
}
figcaption {
  font-size: 14px;
  line-height: 1.55;
  color: var(--muted-foreground);
  margin-top: 0.75rem;
}
.narrow {
  max-width: 370px;
  margin: auto;
}
@media (max-width: 420px) {
  .hub-map {
    margin-inline: -14px;
  }
  figcaption {
    margin-inline: 14px;
  }
}
</style>
