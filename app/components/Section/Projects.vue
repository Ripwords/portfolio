<script setup lang="ts">
import { projects, type Project } from "~/lib/data/projects";
const diagramTitles = {
  edge: "How offline changes reach the server",
  repro: "Where a bug report goes",
  trader: "How a research request runs",
};
const flows = {
  edge: [
    "Tauri saves edits locally in SQLite",
    "Pending changes wait for a connection",
    "The server merges them with edits in PostgreSQL",
    "ElectricSQL sends the latest records back to the device",
  ],
  repro: [
    "A user reports a bug",
    "The widget attaches a screenshot, session replay and logs",
    "The API stores the report in PostgreSQL and the files in object storage",
    "The team reviews it in Repro or GitHub Issues",
  ],
  trader: [
    "The user asks about a stock",
    "The tools fetch prices, news and filings",
    "Analysts compare their findings in LangGraph",
    "The chat shows the results and PostgreSQL saves the run",
  ],
};
const groups = {
  Work: projects.filter((p) => p.client),
  "Open source": projects.filter((p) => p.repo),
};
const group = ref<keyof typeof groups>("Work");
const selected = shallowRef<Project>();
const dialog = useTemplateRef("project");
async function show(project: Project) {
  selected.value = project;
  await nextTick();
  dialog.value?.showModal();
  dialog.value?.scrollTo(0, 0);
}
</script>

<template>
  <section class="chapter" id="projects">
    <div class="flex flex-wrap items-center justify-between gap-5 mb-8">
      <h2>Projects</h2>
      <div class="filters" role="group" aria-label="Filter projects">
        <button
          v-for="(_, key) in groups"
          :key="key"
          :aria-pressed="group === key"
          @click="group = key"
        >
          {{ key }}
        </button>
      </div>
    </div>
    <div class="project-list">
      <button
        v-for="project in groups[group]"
        :key="project.title"
        class="work"
        aria-haspopup="dialog"
        @click="show(project)"
      >
        <span>
          <span class="work-title">{{ project.title }}</span>
          <span class="text-sm text-muted-foreground" v-if="project.client">{{
            project.client
          }}</span>
        </span>
        <span class="work-copy leading-relaxed">
          {{ project.summary }}
          <span class="block mt-3 text-sm text-muted-foreground">{{
            project.stack.slice(0, 3).join(" · ")
          }}</span>
        </span>
        <Icon name="lucide:plus" aria-hidden="true" class="size-5" />
      </button>
    </div>
    <dialog
      ref="project"
      :class="{ wide: selected?.diagram || selected?.screenshot }"
      aria-labelledby="project-name"
      @click.self="dialog?.close()"
      @close="!dialog?.open && (selected = undefined)"
    >
      <article v-if="selected" class="p-6 md:p-10">
        <div class="flex justify-between items-center mb-5">
          <p class="text-primary font-medium">{{ selected.client ?? "Open source" }}</p>
          <button
            class="size-10 grid place-items-center border rounded-full"
            aria-label="Close project"
            autofocus
            @click="dialog?.close()"
          >
            <Icon name="lucide:x" class="size-5" />
          </button>
        </div>
        <h2 id="project-name">{{ selected.title }}</h2>
        <template v-if="selected.diagram === 'hub'">
          <p class="mt-4">{{ selected.need }}</p>
          <DiagramKnowledgeHub />
          <p>{{ selected.approach }}</p>
          <p class="mt-4 text-sm text-muted-foreground">{{ selected.stack.join(" · ") }}</p>
        </template>
        <div
          v-else
          class="mt-5 grid gap-6"
          :class="{ 'lg:grid-cols-[1.1fr_1fr]': selected.screenshot }"
        >
          <a
            v-if="selected.screenshot"
            class="block text-sm lg:col-start-2 lg:row-start-1"
            :href="selected.screenshot.src"
            target="_blank"
            rel="noopener"
          >
            <img v-bind="selected.screenshot" class="mb-2 rounded w-full h-auto" />
            Open full-size screenshot ↗
          </a>
          <div>
            <p>{{ selected.need }}</p>
            <p class="mt-4">{{ selected.approach }}</p>
            <p class="font-mono text-sm mt-6">{{ selected.stack.join(" · ") }}</p>
            <div v-if="selected.repo" class="flex gap-6 flex-wrap mt-6 text-primary">
              <a :href="'https://github.com/Ripwords/' + selected.repo">View on GitHub ↗</a>
              <a v-if="selected.resource" :href="selected.resource[1]"
                >{{ selected.resource[0] }} ↗</a
              >
            </div>
          </div>
        </div>
        <section v-if="selected.diagram && selected.diagram !== 'hub'" class="mt-6 pt-5 border-t">
          <h3 class="text-lg font-medium">
            {{ diagramTitles[selected.diagram] }}
          </h3>
          <ol class="mt-5 text-center lg:sr-only">
            <li v-for="(step, index) in flows[selected.diagram]" :key="step">
              <span v-if="index" class="block my-2 text-muted-foreground" aria-hidden="true"
                >↓</span
              >
              <span class="block bg-secondary rounded p-3">{{ step }}</span>
            </li>
          </ol>
          <div class="mt-4 hidden lg:block" aria-hidden="true">
            <LazyDiagramEdgeSync v-if="selected.diagram === 'edge'" />
            <LazyDiagramRepro v-if="selected.diagram === 'repro'" />
            <LazyDiagramAITrader v-if="selected.diagram === 'trader'" />
          </div>
        </section>
      </article>
    </dialog>
  </section>
</template>
